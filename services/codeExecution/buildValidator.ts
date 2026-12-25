import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { executionLogService } from "@/services/executionLogService";
import type { ValidationIssue } from "@/types/projectArtifact";

export type BuildValidationStepId = "dependencies" | "prisma-generated" | "database-ready" | "lint" | "build";

const LOCK_FILES = ["package-lock.json", "yarn.lock", "pnpm-lock.yaml"];

const fileExists = async (filePath: string): Promise<boolean> => {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
};

const calculateHash = async (paths: string[]): Promise<string> => {
  const hash = createHash("sha256");
  for (const filePath of paths) {
    try {
      const contents = await fs.readFile(filePath);
      hash.update(contents);
    } catch {
      // ignore missing files
    }
  }
  return hash.digest("hex");
};

const resolveLockFile = async (projectDirectory: string): Promise<string | null> => {
  for (const lockFile of LOCK_FILES) {
    const lockPath = path.join(projectDirectory, lockFile);
    if (await fileExists(lockPath)) {
      return lockFile;
    }
  }
  return null;
};

const writeCacheFile = async (projectDirectory: string, fileName: string, payload: Record<string, string>): Promise<void> => {
  const cachePath = path.join(projectDirectory, fileName);
  await fs.writeFile(cachePath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
};

const readCacheFile = async (projectDirectory: string, fileName: string): Promise<Record<string, string> | null> => {
  const cachePath = path.join(projectDirectory, fileName);
  if (!(await fileExists(cachePath))) {
    return null;
  }

  try {
    return JSON.parse(await fs.readFile(cachePath, "utf8"));
  } catch {
    return null;
  }
};

const shouldInstallDependencies = async (projectDirectory: string): Promise<boolean> => {
  const packageJson = path.join(projectDirectory, "package.json");
  const nodeModules = path.join(projectDirectory, "node_modules");
  const lockFile = await resolveLockFile(projectDirectory);

  if (!(await fileExists(packageJson))) {
    return true;
  }

  if (!(await fileExists(nodeModules))) {
    await ensureRootNodeModules(projectDirectory);
    if (await fileExists(nodeModules)) {
      return false;
    }
    return true;
  }

  const hashInputs = [packageJson];
  if (lockFile) {
    hashInputs.push(path.join(projectDirectory, lockFile));
  }

  const currentHash = await calculateHash(hashInputs);
  const cache = await readCacheFile(projectDirectory, ".agentforge-deps-cache.json");
  return cache?.depsHash !== currentHash;
};

const shouldRunPrismaGenerate = async (projectDirectory: string): Promise<boolean> => {
  const schemaPath = path.join(projectDirectory, "prisma", "schema.prisma");
  const prismaClientPath = path.join(projectDirectory, "node_modules", ".prisma", "client");

  if (!(await fileExists(schemaPath)) || !(await fileExists(prismaClientPath))) {
    return true;
  }

  const currentHash = await calculateHash([schemaPath]);
  const cache = await readCacheFile(projectDirectory, ".agentforge-prisma-cache.json");
  return cache?.schemaHash !== currentHash;
};

const shouldPushDatabase = async (projectDirectory: string): Promise<boolean> => {
  const schemaPath = path.join(projectDirectory, "prisma", "schema.prisma");
  const databasePath = path.join(projectDirectory, "prisma", "dev.db");

  if (!(await fileExists(schemaPath)) || !(await fileExists(databasePath))) {
    return true;
  }

  const currentHash = await calculateHash([schemaPath]);
  const cache = await readCacheFile(projectDirectory, ".agentforge-db-cache.json");
  return cache?.schemaHash !== currentHash;
};

export interface BuildValidationStep {
  id: BuildValidationStepId;
  label: string;
  command: string;
  exitCode: number | null;
  output: string;
  success: boolean;
}

export interface BuildValidationResult {
  projectDirectory: string;
  success: boolean;
  exitCode: number | null;
  command: string;
  output: string;
  issues: ValidationIssue[];
  steps: BuildValidationStep[];
}

interface CommandSpec {
  id: BuildValidationStepId;
  label: string;
  executable: "npm" | "npx";
  args: string[];
  command: string;
}

const COMMANDS: Record<BuildValidationStepId, CommandSpec> = {
  dependencies: { id: "dependencies", label: "Dependencies Installed", executable: "npm", args: ["install"], command: "npm install" },
  "prisma-generated": { id: "prisma-generated", label: "Prisma Generated", executable: "npx", args: ["prisma", "generate"], command: "npx prisma generate" },
  "database-ready": { id: "database-ready", label: "Database Ready", executable: "npx", args: ["prisma", "db", "push"], command: "npx prisma db push" },
  lint: { id: "lint", label: "Lint Passed", executable: "npm", args: ["run", "lint"], command: "npm run lint" },
  build: { id: "build", label: "Build Passed", executable: "npm", args: ["run", "build"], command: "npm run build" },
};

const runCommand = async (projectDirectory: string, spec: CommandSpec): Promise<BuildValidationStep> => {
  return await new Promise((resolve) => {
    const environment = { ...process.env };
    delete environment.DATABASE_URL;
    const command = spec.executable;
    const args = process.platform === "win32" && spec.executable !== "npx" ? ["/c", `${spec.executable} ${spec.args.join(" ")}`] : spec.args;
    const executable = process.platform === "win32" && spec.executable !== "npx" ? "cmd.exe" : spec.executable;
    const child = spawn(executable, args, {
      cwd: projectDirectory,
      shell: false,
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
      env: environment,
    });
    let stdout = "";
    let stderr = "";
    child.stdout?.on("data", (chunk) => { stdout += chunk.toString(); });
    child.stderr?.on("data", (chunk) => { stderr += chunk.toString(); });
    child.on("error", (error) => {
      stderr += error.message;
    });
    child.on("close", (exitCode) => {
      const output = `${stdout}${stderr ? `\n${stderr}` : ""}`.trim();
      resolve({ id: spec.id, label: spec.label, command: spec.command, exitCode, output, success: exitCode === 0 });
    });
  });
};

const deepObjectEqual = (left: unknown, right: unknown): boolean => {
  try {
    return JSON.stringify(left) === JSON.stringify(right);
  } catch {
    return false;
  }
};

const ensureRootNodeModules = async (projectDirectory: string): Promise<void> => {
  const rootPackagePath = path.join(process.cwd(), "package.json");
  const projectPackagePath = path.join(projectDirectory, "package.json");
  const rootNodeModules = path.join(process.cwd(), "node_modules");
  const targetNodeModules = path.join(projectDirectory, "node_modules");

  if (!(await fileExists(rootPackagePath)) || !(await fileExists(projectPackagePath)) || !(await fileExists(rootNodeModules))) {
    return;
  }

  const [rootPackage, projectPackage] = await Promise.all([
    fs.readFile(rootPackagePath, "utf8").then((content) => JSON.parse(content) as Record<string, unknown>),
    fs.readFile(projectPackagePath, "utf8").then((content) => JSON.parse(content) as Record<string, unknown>),
  ]);

  if (!deepObjectEqual(rootPackage.dependencies, projectPackage.dependencies) || !deepObjectEqual(rootPackage.devDependencies, projectPackage.devDependencies)) {
    return;
  }

  try {
    await fs.symlink(rootNodeModules, targetNodeModules, "junction");
    executionLogService.add({
      level: "info",
      actor: "Build Validator",
      message: "Reused root node_modules for generated project.",
      metadata: { projectDirectory, source: rootNodeModules, target: targetNodeModules },
    });
  } catch {
    // Ignore symlink failures and let install fallback proceed
  }
};

export class BuildValidator {
  async validate(projectDirectory: string): Promise<BuildValidationResult> {
    const steps: BuildValidationStep[] = [];
    const installNeeded = await shouldInstallDependencies(projectDirectory);
    const prismaGenerateNeeded = await shouldRunPrismaGenerate(projectDirectory);
    const dbPushNeeded = await shouldPushDatabase(projectDirectory);

    if (installNeeded) {
      const installStep = await runCommand(projectDirectory, COMMANDS.dependencies);
      steps.push(installStep);
      if (!installStep.success) {
        return this.buildResult(projectDirectory, steps);
      }
      const packageJson = path.join(projectDirectory, "package.json");
      const lockFile = (await resolveLockFile(projectDirectory)) ?? "";
      const cacheInput = [packageJson];
      if (lockFile) cacheInput.push(path.join(projectDirectory, lockFile));
      const depsHash = await calculateHash(cacheInput);
      await writeCacheFile(projectDirectory, ".agentforge-deps-cache.json", { depsHash });
    }

    const parallelSpecs: CommandSpec[] = [];
    if (prismaGenerateNeeded) parallelSpecs.push(COMMANDS["prisma-generated"]);
    if (dbPushNeeded) parallelSpecs.push(COMMANDS["database-ready"]);
    parallelSpecs.push(COMMANDS.lint);

    const parallelResults = await Promise.all(parallelSpecs.map((spec) => runCommand(projectDirectory, spec)));
    steps.push(...parallelResults);

    const failedParallel = parallelResults.find((step) => !step.success);
    if (!failedParallel) {
      const buildStep = await runCommand(projectDirectory, COMMANDS.build);
      steps.push(buildStep);
      if (buildStep.id === "build" && buildStep.success) {
        executionLogService.add({
          level: "success",
          actor: "Build Validator",
          message: "Build completed successfully.",
          metadata: { projectDirectory },
        });
      }
    }

    for (const step of parallelResults) {
      if (step.success && step.id === "prisma-generated") {
        const schemaPath = path.join(projectDirectory, "prisma", "schema.prisma");
        const schemaHash = await calculateHash([schemaPath]);
        await writeCacheFile(projectDirectory, ".agentforge-prisma-cache.json", { schemaHash });
      }
      if (step.success && step.id === "database-ready") {
        const schemaPath = path.join(projectDirectory, "prisma", "schema.prisma");
        const schemaHash = await calculateHash([schemaPath]);
        await writeCacheFile(projectDirectory, ".agentforge-db-cache.json", { schemaHash });
      }
    }

    return this.buildResult(projectDirectory, steps);
  }

  private buildResult(projectDirectory: string, steps: BuildValidationStep[]): BuildValidationResult {
    const failedStep = steps.find((step) => !step.success);
    const output = steps.map((step) => `${step.command}\n${step.output || `(exit code ${step.exitCode ?? "unknown"})`}`).join("\n\n");
    const success = steps.length > 0 && !failedStep;

    return {
      projectDirectory,
      success,
      exitCode: failedStep?.exitCode ?? steps.at(-1)?.exitCode ?? null,
      command: steps.map((step) => step.command).join(" && "),
      output,
      steps,
      issues: [{
        severity: success ? "warning" : "error",
        label: success ? "Deployment validation completed" : `${failedStep?.label ?? "Deployment"} failed`,
        details: output || "No command output was captured.",
      }],
    };
  }
}

export async function validateProjectBuild(projectDirectory: string): Promise<BuildValidationResult> {
  return await new BuildValidator().validate(projectDirectory);
}
