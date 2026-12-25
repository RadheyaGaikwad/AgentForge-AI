import path from "node:path";
import { agentforgePrisma } from "@/lib/agentforgePrisma";

const DEMO_USER_EMAIL = "demo@agentforge.local";

async function getDemoUser() {
  let user = await agentforgePrisma.user.findUnique({ where: { email: DEMO_USER_EMAIL } });
  if (!user) {
    user = await agentforgePrisma.user.create({
      data: {
        email: DEMO_USER_EMAIL,
        passwordHash: "demo-password",
      },
    });
  }
  return user;
}

export async function GET(): Promise<Response> {
  const user = await getDemoUser();
  const projects = await agentforgePrisma.project.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  return Response.json(projects);
}

export async function POST(request: Request): Promise<Response> {
  const user = await getDemoUser();
  const body = await request.json().catch(() => ({})) as { name?: string; prompt?: string; projectType?: string };
  const name = body.name?.trim() || "Untitled Project";
  const prompt = body.prompt?.trim() || "";
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "generated-project";
  const project = await agentforgePrisma.project.create({ data: { name, prompt, status: "Planning", outputFolder: ["GeneratedProjects", slug].join("/"), userId: user.id } });
  return Response.json({ ...project, projectType: body.projectType ?? "Web Application" }, { status: 201 });
}
