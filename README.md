# AgentForge AI

### AI-Powered Multi-Agent Software Engineering Platform

**Turn a natural-language idea into a complete software project using a team of specialized AI engineering agents.**

AgentForge AI is an AI-powered software engineering workspace that coordinates multiple specialized agents to plan, architect, build, validate, and package web and desktop applications.

Instead of manually handling every stage of software development, users can describe their application idea and let AgentForge coordinate an AI-driven engineering workflow.

**[Live Demo](https://agent-forge-ai-lovat.vercel.app/) · [GitHub Repository](https://github.com/RadheyaGaikwad/AgentForge-AI)**

---

## 1. Project Overview

Building software involves multiple stages, including requirement analysis, system architecture, frontend development, backend development, database design, testing, and deployment.

Managing these stages individually can be time-consuming, especially for independent developers and students.

**AgentForge AI addresses this challenge through a multi-agent architecture.**

A user provides a project description, selects the application type, and initiates the workflow. AgentForge coordinates nine specialized engineering roles that collaborate through shared project context and task dependencies.

The platform provides a centralized workspace where users can monitor execution, review generated files, preview applications, and download the generated project.

### What makes AgentForge different?

- Converts natural-language requirements into structured development tasks.
- Coordinates nine specialized engineering agents.
- Uses task dependencies and parallel-work scheduling.
- Maintains shared project context across agents.
- Supports AI provider configuration through OpenRouter and a mock provider.
- Validates generated project files and build configurations.
- Provides application preview and ZIP export capabilities.

## 2. Key Features

| Feature | Description |
|---|---|
| AI Project Generation | Converts application ideas into structured software projects. |
| Multi-Agent Collaboration | Coordinates nine specialized engineering agents. |
| Intelligent Planning | Breaks requirements into milestones and development tasks. |
| Shared Context | Maintains project information across agent interactions. |
| Workflow Orchestration | Manages task dependencies, execution, and progress. |
| AI Provider Integration | Supports OpenRouter integration and mock execution. |
| Code Validation | Checks generated files, dependencies, and build results. |
| Live Preview | Starts a local preview of generated applications. |
| ZIP Export | Packages generated project files for download. |
| Project Workspace | Provides a centralized interface for monitoring development. |

## 3. How AgentForge Works

The development process follows a structured multi-agent workflow.

```mermaid
flowchart TD
    A["User Project Idea"] --> B["Project Creation"]
    B --> C["Requirement Analysis"]
    C --> D["AI Orchestrator"]
    D --> E["Project Manager"]
    E --> F["Architecture Design"]
    F --> G["Task Planning & Scheduling"]
    G --> H["Specialized AI Agents"]
    H --> I["Code Generation"]
    I --> J["Validation & Review"]
    J --> K{"Validation Successful?"}
    K -->|Yes| L["Preview & ZIP Export"]
    K -->|No| M["Review & Corrections"]
    M --> I
    L --> N["Generated Application"]
```

### Development Workflow

1. **Project Creation:** The user provides an application name, description, and project type.
2. **Requirement Analysis:** The Project Manager organizes the requirements and creates milestones.
3. **Architecture Planning:** The Architecture Agent defines the technical structure.
4. **Task Distribution:** The orchestrator assigns development tasks to specialized agents.
5. **Code Generation:** Frontend, backend, and database agents work on their respective responsibilities.
6. **Quality Checks:** QA and validation services check generated project artifacts.
7. **Project Delivery:** The deployment workflow prepares the generated application for preview and ZIP export.

## 4. The Nine AI Engineering Agents

AgentForge uses nine specialized engineering roles to organize software development responsibilities.

| AI Agent | Responsibility |
|---|---|
| Project Manager | Analyzes requirements, defines milestones, and coordinates development. |
| Architecture Agent | Designs system architecture, technology choices, and project structure. |
| Frontend Engineer | Develops user interfaces, pages, components, and interactions. |
| Backend Engineer | Handles APIs, server-side logic, and application functionality. |
| Database Engineer | Designs database schemas, relationships, and data persistence. |
| QA Engineer | Reviews generated files, dependencies, and build validation results. |
| DevOps Engineer | Handles project configuration, dependencies, and deployment preparation. |
| Documentation Agent | Generates project documentation and technical handoff information. |
| Deployment Agent | Coordinates validation, application preview, and project packaging. |

**Note:** These are specialized roles coordinated by the orchestration engine, not nine independent server processes.

## 5. Technology Stack

AgentForge is built using a modern full-stack JavaScript ecosystem.

| Category | Technologies |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| State Management | Zustand |
| Backend | Next.js API Routes |
| Database | SQLite |
| ORM | Prisma 6 |
| AI Integration | OpenRouter API |
| AI Orchestration | Custom Multi-Agent Orchestration Engine |
| Workflow Management | Task Queue, Scheduler, Workflow Engine |
| Code Validation | Custom Build Validator |
| Package Management | npm |
| Version Control | Git and GitHub |

## 6. System Architecture

AgentForge follows a modular architecture that separates the user interface, API layer, orchestration engine, and execution services.

| Layer | Main Components | Purpose |
|---|---|---|
| Presentation | Landing, Dashboard, Workspace, Settings | User interaction and monitoring |
| API | Next.js API Routes | Handles application requests |
| Orchestration | AI Orchestrator, Planning Engine, Agent Coordinator | Manages agent execution |
| AI Integration | Provider Factory, OpenRouter, Mock Provider | Handles AI requests and responses |
| Execution | Project Generator, Template Manager, File Registry | Creates and organizes project files |
| Validation | Build Validator, Project Verifier | Checks generated applications |
| Persistence | Prisma, SQLite | Stores project and session information |
| Delivery | Preview Manager, ZIP Export | Provides preview and downloadable output |

### Core Engineering Concepts

- **Multi-Agent Orchestration:** Coordinates specialized agents through a centralized execution workflow.
- **Shared Context:** Allows agents to access project requirements and relevant outputs from other stages.
- **Task Scheduling:** Manages task dependencies and identifies work that can execute in parallel.
- **Provider Abstraction:** Separates AI provider configuration from orchestration logic.
- **Project Validation:** Checks generated files, imports, dependencies, and build results.

## 7. AI Provider Integration

AgentForge includes a configurable provider system.

| Provider | Current Implementation |
|---|---|
| OpenRouter | Live API integration with model routing |
| Mock Provider | Local deterministic responses |
| OpenAI | Provider abstraction with fallback behavior |
| Anthropic Claude | Provider abstraction with fallback behavior |
| Google Gemini | Provider abstraction with fallback behavior |
| DeepSeek | Provider abstraction with fallback behavior |

**Important:** OpenRouter is currently the live API implementation. The other listed providers use the base fallback behavior and require provider-specific API implementations for live requests.

The mock provider allows the platform's workflow to be demonstrated without requiring external AI API credentials.

## 8. Project Screenshots

The following screenshots illustrate the main application interfaces.

### Landing Page

![AgentForge AI Landing Page](screenshots/home.png)

### Project Creation

![AgentForge AI Project Creation](screenshots/new-project.png)

### Workspace

![AgentForge AI Workspace](screenshots/workspace.png)

### Generated Application

![Generated Application](screenshots/generated-app.png)

### Project Download

![Project ZIP Download](screenshots/zip-download.png)

## 9. Project Structure

```text
AgentForge-AI/
│
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── projects/
│   │   ├── preview/
│   │   ├── project-generator/
│   │   └── project-archive/
│   │
│   ├── dashboard/
│   ├── login/
│   ├── new-project/
│   ├── settings/
│   └── workspace/
│
├── components/
│   ├── dashboard/
│   ├── landing/
│   ├── new-project/
│   ├── ui/
│   └── workspace/
│
├── constants/
├── hooks/
├── lib/
│   ├── orchestrator/
│   └── providers/
│
├── prisma/
├── prompts/
├── services/
│   ├── engines/
│   ├── export/
│   ├── planning/
│   ├── review/
│   └── codeExecution/
│
├── stores/
├── types/
├── screenshots/
│
├── package.json
├── prisma/schema.prisma
└── README.md
```

## 10. Getting Started

Follow these steps to run AgentForge AI locally.

### Prerequisites

- Node.js 20 or later
- npm
- Git
- OpenRouter API key (optional; required for live OpenRouter requests)

### Step 1: Clone the Repository

```bash
git clone https://github.com/RadheyaGaikwad/AgentForge-AI.git

cd AgentForge-AI
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` or `.env.local` file in the project root.

```env
DATABASE_URL="file:./agentforge.db"

AI_PROVIDER="mock"
AI_MODEL="Mock Agent"
AI_TEMPERATURE="0.7"
AI_MAX_TOKENS="2048"
AI_STREAMING="true"

# Optional: Required for live OpenRouter requests
OPENROUTER_API_KEY="your_openrouter_api_key"
OPENROUTER_BASE_URL="https://openrouter.ai/api/v1"
```

The mock provider can be used for local development without an external API key.

### Step 4: Initialize the Database

```bash
npx prisma generate

npx prisma db push
```

### Step 5: Start the Development Server

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

### Step 6: Run Validation

```bash
npm run lint

npm run build
```

**Security:** Never commit API keys, passwords, or `.env` files to GitHub.

## 11. Future Enhancements

| Area | Planned Improvement |
|---|---|
| AI Agents | Improve agent reasoning and collaboration. |
| AI Providers | Add complete live integrations for additional providers. |
| Code Generation | Improve generated code quality and reliability. |
| Testing | Add automated testing and stronger validation. |
| Execution | Introduce isolated execution environments for generated code. |
| Deployment | Support more deployment platforms. |
| Scalability | Introduce background workers and job queues. |
| Security | Strengthen authentication, API security, and sandboxing. |

## 12. Project Status and Limitations

AgentForge AI is an evolving software engineering project.

The current implementation includes project creation, multi-agent workflow orchestration, configurable AI providers, generated artifact management, validation, local preview, and ZIP export.

Some capabilities still require further development before production use:

- Authentication currently uses a demo login/session implementation.
- OpenRouter is the currently implemented live AI provider.
- Other provider integrations require additional implementation.
- Generated code execution requires stronger sandboxing for untrusted projects.
- Local preview and filesystem-based generation require a suitable persistent Node.js environment.
- Production deployment requires additional security and infrastructure work.

## 13. Author

**Radheya Gaikwad**

B.E. Artificial Intelligence and Data Science

Interested in AI Engineering, Generative AI, Multi-Agent Systems, and Software Development.

- **GitHub:** [RadheyaGaikwad](https://github.com/RadheyaGaikwad)
- **LinkedIn:** [Radheya Gaikwad](https://www.linkedin.com/in/radhegaikwad/)
- **Live Project:** [AgentForge AI](https://agent-forge-ai-lovat.vercel.app/)

---

If you find AgentForge AI interesting, consider giving the repository a ⭐.

**Built with Next.js, TypeScript, and AI-powered engineering workflows.**
