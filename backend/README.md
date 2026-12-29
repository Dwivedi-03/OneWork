# OneWork Backend

The backend API for **OneWork**, an enterprise AI-powered work management platform.

## Overview

OneWork brings together organization management, projects, tasks, collaboration, and AI-assisted workflows.

This repository contains the backend API built with NestJS and TypeScript.

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Backend framework:** NestJS
- **Package manager:** pnpm
- **Database:** PostgreSQL
- **ORM:** Prisma

## Project Structure

```text
backend/
├── src/
│   ├── config/
│   │   ├── app-config.module.ts
│   │   └── app-config.service.ts
│   ├── health/
│   │   ├── health.module.ts
│   │   ├── health.controller.ts
│   │   └── health.service.ts
│   ├── app.module.ts
│   └── main.ts
├── test/
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## Prerequisites

- Node.js version compatible with the project's dependencies
- pnpm
- Git

Check your installed versions:

```bash
node --version
pnpm --version
```

## Setup

1. Clone the repository.

2. From the repository root: Open the `backend` directory.

```bash
cd backend
pnpm install
```

3. Install dependencies:

If dependencies are already installed, you can skip installation unless the lockfile or dependencies have changed.

## Development

List the scripts available in the project:

```bash
pnpm run
```

Start the development server using the development script defined in `package.json`. In a standard NestJS starter, this is usually:

```bash
pnpm run start:dev
```

The default development URL is:

```text
http://localhost:4000
```

## Health API

### Endpoint

`GET /api/v1/health`

### Successful response

HTTP status: `200 OK`

```json
{
  "status": "ok",
  "service": "onework-api",
  "environment": "development"
}
```

This endpoint verifies that the API process is responding. It does not yet verify database connectivity or the health of external services.

## Architecture

### Modules

Modules organize related backend functionality. `AppModule` is the root module, and `HealthModule` owns the health endpoint.

### Controllers

Controllers receive HTTP requests and call the relevant service.

### Providers and services

Providers are classes that NestJS can manage through its dependency injection container. `HealthService` contains health-response logic, while `AppConfigService` reads application configuration.

### Dependency injection

Services are injected through constructors. A module must register a provider and export it when another module needs to consume it.

## Build

Compile the TypeScript application:

```bash
pnpm run build
```

## Testing

Inspect the available scripts first:

```bash
pnpm run
```

Run the project's configured test scripts when available. The repository currently includes test-related files; confirm the configured test runner and scripts before assuming Jest or another runner is being used.

## API Conventions

- API prefix: `/api/v1`
- Request and response contracts should use TypeScript types where appropriate.
- Controllers handle HTTP requests and delegate application logic to services.
- Modules group related functionality.
- Validation and authentication will be added as the backend develops.

## Development Roadmap

1. NestJS setup and health endpoint
2. Modules, providers, dependency injection and configuration
3. PostgreSQL and Prisma integration
4. Authentication and authorization
5. Organizations and membership
6. Projects and task management
7. Testing, deployment, and production hardening

## Git Workflow

Use focused commits that describe one logical change:

```bash
git status
git add backend
git commit -m "feat(api): add health endpoint and setup docs"
```

- Review staged changes before committing.
- Avoid committing secrets, `.env` files with credentials, or generated build output (`dist/`, `node_modules/`).

## Available Endpoint

| Method | Endpoint         | Purpose                           |
| ------ | ---------------- | --------------------------------- |
| GET    | `/api/v1/health` | Verify that the API is responding |

## Development Commands

```bash
npm run start:dev
npm run build
npm run test
npm run lint
```

Check `package.json` for the scripts available in this project.

## Environment Variables

The application will use a `.env` file for local configuration as the project grows. Never commit real secrets or production database credentials. Keep `.env.example` populated with placeholders only.

## Project Structure

- `src/main.ts` — application bootstrap
- `src/app.module.ts` — root module
- `src/app.controller.ts` — HTTP routes
- `src/app.service.ts` — application logic

Feature modules will be added as authentication, organizations, projects, and tasks are implemented.
