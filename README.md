# AgentForge AI

<div align="center">

**An AI-assisted, multi-agent software engineering workspace for generating complete business applications from a natural-language brief.**

[![Next.js](https://img.shields.io/badge/Next.js-16.2.10-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](#license)

[Features](#features) · [Architecture](#architecture) · [AI agents](#ai-agents) · [Getting started](#getting-started) · [Deployment](#deployment) · [Interview guide](#interview-guide)

</div>

---

## Overview

**AgentForge AI** is a full-stack Next.js platform that transforms a project request into a tracked engineering workflow. Users describe a web or desktop application, launch a virtual engineering team, follow progress in a workspace, review generated artifacts, start a local preview, and download the output as a ZIP archive.

The platform combines:

- A guided project-creation experience
- Nine specialized engineering roles
- A staged workflow with task dependencies
- Shared project context and conversation memory
- Mock generation and configurable LLM provider integration
- Artifact assembly and code validation
- Local preview server management
- SQLite-backed project persistence
- Downloadable generated-project archives

> Current implementation note: the workspace has a deterministic mock execution pipeline and a provider abstraction. OpenRouter is the only live API implementation with chat-completion routing. OpenAI, Anthropic, Gemini, and DeepSeek classes currently inherit deterministic fallback behavior unless extended with provider-specific API calls.

---

## Features

### Project creation

- Natural-language project name and description
- Web or desktop application selection
- Three-step launch flow
- Automatic project record creation
- Session handoff into the workspace

### Multi-agent workspace

- Nine assigned agent roles
- Planning, architecture, implementation, QA, documentation, and deployment stages
- Live progress and status updates
- Agent task assignment
- Timeline events
- Workflow dependencies and parallel-work scheduling
- Activity, progress, preview, and delivery panels

### Provider settings

- Mock provider
- OpenRouter
- OpenAI
- Anthropic Claude
- Google Gemini
- DeepSeek
- Temperature and token configuration
- Streaming toggle
- API-key validation
- Provider health checks
- Automatic fallback to the mock provider

### Generated project delivery

- Generated files stored under `GeneratedProjects/`
- Architecture-aware templates and extra artifacts
- Project manifest and file registry
- Import, dependency, duplicate, and empty-file validation
- Prisma generation and database setup checks
- Dependency installation, lint, and production build checks
- Local preview server startup
- ZIP download through a server-side API route

---

## Technology Stack

| Area | Technology |
|---|---|
| UI | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS 4, Framer Motion, Lucide React |
| State | Zustand stores |
| Database | Prisma 6, SQLite |
| Authentication | Demo login flow with server-side sessions |
| AI providers | OpenRouter, provider abstraction, mock fallback |
| Orchestration | Custom runtime, workflow engine, task queue, scheduler |
| Validation | Custom build validator, code-quality checks |
| Preview | Local child-process server manager |
| Archive export | Custom ZIP generation |
| Package manager | npm |

---

## Architecture

```text
Browser
  |
  | Project prompt / settings / review actions
  v
Next.js App Router
  |-- Landing, Dashboard, Project Creation, Workspace, Settings
  |-- API Routes: projects, preview, archive, authentication
  |
  v
Orchestration Layer
  |-- Orchestrator
  |-- AIOrchestratorEngine
  |-- MockOrchestratorEngine
  |-- Planning Engine
  |-- Agent Coordinator
  |-- Parallel Scheduler
  |-- Shared Context Service
  |-- Conversation Memory
  |
  v
Execution Services
  |-- Prompt Builder
  |-- Provider Factory / Router / Safe Provider
  |-- Project Memory
  |-- Project Generator
  |-- Template Manager
  |-- File Registry
  |-- Project Verifier
  |
  v
Generated Project
  |-- Source files
  |-- Prisma schema and database
  |-- Build and validation logs
  |-- Preview manifest
  |-- ZIP archive
```

### Execution flow

1. A user creates a project with a name, prompt, and application type.
2. The project API creates a SQLite project record and an output-folder reference.
3. `OrchestrationRuntime` initializes `AIOrchestratorEngine`.
4. The planning engine creates milestones and task dependencies.
5. The agent coordinator assigns each task to the correct role.
6. The parallel scheduler identifies tasks that can run independently.
7. The agent loop executes one agent step at a time.
8. Shared context carries requirements and outputs between agents.
9. The project builder registers generated artifacts and validates dependencies.
10. The deployment stage installs dependencies, prepares Prisma, lints, and builds.
11. A local preview server starts when validation succeeds.
12. The user can review or download the generated project.

---

## AI Agents

AgentForge models software delivery as a sequence of specialized roles. These roles are domain-specific responsibilities in the orchestration model; they are not separate running server processes.

| Agent role | Responsibility | Main inputs | Main outputs |
|---|---|---|---|
| Project Manager | Converts the brief into scope, milestones, priorities, and sequencing | Project prompt, requirements | Execution plan, milestone structure, readiness state |
| Architecture Agent | Defines framework, folder structure, module boundaries, and technical decisions | Brief, project type, plan | Architecture summary and project manifest |
| Frontend Engineer | Produces the UI, pages, components, interactions, and responsive behavior | Architecture and requirements | Frontend files and components |
| Backend Engineer | Produces APIs, actions, service logic, validation, and integration boundaries | Architecture and requirements | Routes, services, and server behavior |
| Database Engineer | Defines entities, relationships, migrations, and persistence strategy | Architecture, backend needs | Prisma schema and database setup |
| QA Engineer | Checks structure, imports, dependencies, build results, and edge cases | Generated artifacts | Validation issues and review result |
| DevOps Engineer | Prepares dependencies, generated assets, runtime configuration, and delivery checks | Generated project | Build validation and deployment readiness |
| Documentation Agent | Creates handoff information and implementation documentation | Project state and artifacts | README and technical guidance |
| Deployment Agent | Runs install, Prisma, lint, build, preview, and packaging stages | Validated project | Preview URL, logs, and downloadable archive |

### Coordination model

The runtime uses a shared context object, project memory, task queue, workflow engine, conversation memory, and timeline service.

- **Shared context** retains project information, architecture, requirements, and generated-file references.
- **Project memory** retains generated files, database selection, integrations, and recent changes.
- **Conversation memory** records agent responses during the orchestration.
- **Task queue** assigns work and tracks task state.
- **Workflow engine** manages dependency nodes.
- **Parallel scheduler** identifies ready workstreams.
- **Review engine / project verifier** evaluates the final output.
- **Event bus** publishes execution events for logs and UI state.

---

## Provider System

The settings page controls provider selection and execution configuration.

| Provider | Current behavior |
|---|---|
| Mock | Deterministic local responses for development and demonstration |
| OpenRouter | Live chat-completion requests, model routing, retries, timeout, fallback, and key validation |
| OpenAI | Base-provider deterministic response unless a provider-specific API implementation is added |
| Anthropic Claude | Base-provider deterministic response unless a provider-specific API implementation is added |
| Google Gemini | Base-provider deterministic response unless a provider-specific API implementation is added |
| DeepSeek | Base-provider deterministic response unless a provider-specific API implementation is added |

### OpenRouter routing

The router selects models for agent roles:

| Role/task | Example model |
|---|---|
| Architecture and frontend | `anthropic/claude-sonnet` |
| Backend and project management | `openai/gpt-4.1` |
| Database | `deepseek/deepseek-chat` |
| QA | `google/gemini-2.5-pro` |
| Default | `openai/gpt-4.1` |

The OpenRouter provider supports:

- Configured model selection
- Role-based model candidates
- Ordered fallback models
- Retry attempts
- Request timeout
- Streaming mode
- Usage recording
- `/models` API key validation
- Safe fallback to `MockProvider`

### Settings terms

| Term | Meaning |
|---|---|
| Temperature | Controls response randomness; lower values are more deterministic |
| Max tokens | Maximum generated response length |
| Streaming | Enables incremental streamed output where supported |
| API key | Provider credential; never commit it to Git |
| Base URL | API endpoint, defaulting to `https://openrouter.ai/api/v1` |
| Health check | Tests whether the provider is reachable and usable |
| Mock Agent | Local deterministic provider used without external AI credentials |

---

## Database

The platform database is managed through Prisma and SQLite.

```prisma
model User {
  id           String
  email        String
  passwordHash String
  projects     Project[]
  sessions     Session[]
}

model Project {
  id           String
  name         String
  prompt       String
  status       String
  outputFolder String
  createdAt    DateTime
  userId       String
}

model Session {
  id        String
  token     String
  expiresAt DateTime
  userId    String
}
```

The current project API uses a demo user and stores project metadata. Authentication routes contain the demo login/session logic, while future production work can replace the demo credential flow with verified passwords, secure sessions, OAuth, or a hosted identity provider.

---

## Project Structure

```text
app/
  api/
    auth/
    preview/
    project-archive/
    project-generator/
    projects/
  dashboard/
  login/
  new-project/
  settings/
  workspace/
components/
  dashboard/
  landing/
  new-project/
  ui/
  workspace/
constants/
hooks/
lib/
  orchestrator/
  providers/
prisma/
services/
  engines/
  export/
  planning/
  review/
  codeExecution/
stores/
types/
GeneratedProjects/
screenshots/
```

---

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- Git
- An OpenRouter API key only if live provider calls are needed

### 1. Clone

```bash
git clone https://github.com/RadheyaGaikwad/AgentForge-AI.git
cd AgentForge-AI
```

### 2. Install

```bash
npm install
```

### 3. Configure environment

Create `.env` or `.env.local`:

```env
DATABASE_URL="file:./agentforge.db"

AI_PROVIDER="mock"
AI_MODEL="Mock Agent"
AI_TEMPERATURE="0.7"
AI_MAX_TOKENS="2048"
AI_STREAMING="true"

# Required only for live OpenRouter requests
OPENROUTER_API_KEY="your-key"
OPENROUTER_BASE_URL="https://openrouter.ai/api/v1"
```

Browser settings can override environment defaults. Never commit API keys or `.env` files.

### 4. Prepare the database

```bash
npx prisma generate
npx prisma db push
```

### 5. Run

```bash
npm run dev
```

Open `http://localhost:3000`.

### 6. Validate

```bash
npm run lint
npm run build
```

---

## Preview and ZIP Workflow

After orchestration completes:

1. The deployment stage validates dependencies and Prisma setup.
2. `npm run lint` and `npm run build` run in the generated project directory.
3. A preview server starts on an available local port.
4. The preview route returns the detected URL.
5. The archive route reads the generated project directory.
6. `node_modules`, `.next`, `.history`, diffs, snapshots, and internal AgentForge files are excluded from the ZIP.

Preview and ZIP behavior requires server-side filesystem access. This is a key deployment consideration for static or fully serverless platforms.

---

## Deployment

### Next.js application

Deploy the AgentForge control plane to a Node-compatible platform such as Vercel, Render, Railway, or a VPS.

Before production deployment:

- Replace demo authentication
- Move secrets to server-side environment variables
- Replace SQLite if concurrent/hosted persistence is required
- Add Prisma migration workflows
- Restrict API routes
- Add rate limits and request size limits
- Use object storage for generated projects
- Add job queues and worker processes for long-running builds
- Use isolated build containers instead of invoking local child processes
- Add Sentry or structured logging
- Add per-user provider-key encryption
- Add CSP and CORS controls

### Database choices

SQLite is suitable for local development and demonstrations. For production, PostgreSQL is the recommended next step. Update `prisma/schema.prisma`, `DATABASE_URL`, migrations, and database-specific deployment configuration.

### Preview and generated apps

The current preview system starts a child process and returns a local URL. This works in a persistent Node environment or container, but not in a browser-only static deployment or a restricted serverless function. Production deployment should create dedicated preview pods or ephemeral containers.

---

## API Overview

| Route | Methods | Purpose |
|---|---|---|
| `/api/auth/login` | POST | Demo authentication |
| `/api/auth/logout` | POST | End session |
| `/api/projects` | GET, POST | List/create project records |
| `/api/preview` | GET, POST | Resolve or start a generated-project preview |
| `/api/project-archive` | GET | Download a generated project ZIP |
| `/api/project-generator` | POST | Generate project artifacts |

---

## Security and Limitations

AgentForge should be treated as a prototype for trusted local or controlled environments until the following work is completed:

- Demo authentication is not production authentication.
- API keys must not be exposed to generated logs or client bundles.
- Generated code should be sandboxed and scanned.
- Filesystem and shell operations need strict path and command allowlists.
- Long-running builds need queues and resource limits.
- SQLite is not designed for horizontally scaled serverless deployment.
- Preview processes need lifecycle and cleanup management.
- The provider classes other than OpenRouter require provider-specific implementations.
- Automated validation does not replace human code review or security testing.

---

## Testing and Quality

Recommended checks:

```bash
npm run lint
npm run build
npx prisma validate
npx prisma generate
```

For a stronger production setup, add:

- React component tests
- API route tests
- Provider adapter mocks
- State-store tests
- ZIP integrity tests
- Preview lifecycle tests
- Path-traversal tests
- Prisma migration tests
- End-to-end project creation tests

---

## Interview Guide

A complete PDF interview guide is included with the project documentation. It explains:

- The problem and project motivation
- Frontend, API, database, orchestration, provider, and deployment layers
- Every agent role and handoff
- Shared context and coordination
- Provider routing and fallback behavior
- State management
- Preview and ZIP internals
- Trade-offs and future improvements
- Short answers and long answers for technical interviews

---

## Author

**Radheya Gaikwad**  
Artificial Intelligence and Data Science

- GitHub: [https://github.com/RadheyaGaikwad](https://github.com/RadheyaGaikwad)
- Repository: [https://github.com/RadheyaGaikwad/AgentForge-AI](https://github.com/RadheyaGaikwad/AgentForge-AI)
- LinkedIn: [https://www.linkedin.com/in/radhegaikwad](https://www.linkedin.com/in/radhegaikwad)

---

## License

MIT License. You are responsible for provider credentials, generated code, deployment infrastructure, and legal/compliance requirements when using the project.
