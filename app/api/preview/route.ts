import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { resolvePreviewUrl } from "@/services/previewService";

const slugifyProjectName = (value: string): string => {
  const normalized = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return normalized || "generated";
};

const resolveProjectDirectory = (projectName?: string, projectPath?: string): string | null => {
  const generatedRoot = path.join(process.cwd(), "GeneratedProjects");

  if (projectPath) {
    const resolvedPath = path.resolve(projectPath);
    const candidate = resolvedPath.startsWith(generatedRoot) ? resolvedPath : path.resolve(process.cwd(), projectPath);
    if (!candidate.startsWith(generatedRoot)) {
      return null;
    }
    return candidate;
  }

  if (!projectName?.trim()) {
    return null;
  }

  const slug = slugifyProjectName(projectName);
  return path.join(generatedRoot, slug);
};

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest): Promise<Response> {
  const projectName = request.nextUrl.searchParams.get("project") ?? "";
  const projectPath = request.nextUrl.searchParams.get("projectPath") ?? "";
  const projectDirectory = resolveProjectDirectory(projectName, projectPath);

  if (!projectDirectory) {
    return NextResponse.json({ previewUrl: "", error: "A project name or valid generated project path is required." }, { status: 400 });
  }

  const previewUrl = await resolvePreviewUrl(projectDirectory);
  if (!previewUrl) {
    return NextResponse.json({ previewUrl: "", error: "Unable to start or detect the project preview." }, { status: 502 });
  }

  return NextResponse.json({ previewUrl });
}

export async function POST(request: NextRequest): Promise<Response> {
  const body = (await request.json().catch(() => ({}))) as { projectName?: string; projectPath?: string };
  const projectDirectory = resolveProjectDirectory(body.projectName?.trim(), body.projectPath?.trim());

  if (!projectDirectory) {
    return NextResponse.json({ previewUrl: "", error: "A project name or valid generated project path is required." }, { status: 400 });
  }

  const previewUrl = await resolvePreviewUrl(projectDirectory);
  if (!previewUrl) {
    return NextResponse.json({ previewUrl: "", error: "Unable to start or detect the project preview." }, { status: 502 });
  }

  return NextResponse.json({ previewUrl });
}
