# ImgForge

ImgForge is a clean-room, architecture-first demo service for managing container image lifecycles (create, patch, build, parameters, dependencies) with pluggable integrations for Okta auth and AWS ECR. It is designed for local use and portfolio demonstration.

## Why it exists
- Demonstrates modular NestJS service design.
- Shows how to model image build orchestration and patching workflows.
- Uses adapters for external systems (Okta/ECR) with local mocks.

## Architecture (high level)
- **Auth module**: validates JWTs through an Okta adapter.
- **Image module**: core image entities, patching, and dependency management.
- **Parameter module**: manages build parameters (SSM-like behavior).
- **Build module**: plan/apply build flow and emits audit events.
- **Registry module**: abstraction for ECR/Docker registry checks.
- **Audit module**: event log for key actions.
- **Hub module**: a lightweight event dispatcher that records audits.

External integrations are interface-based and default to mock adapters for local runs.

## Architecture diagrams

### Context (flowchart)
```mermaid
flowchart LR
  Dev[Developer] -->|HTTP/JSON| API[ImgForge API]
  API -->|Validate tokens| Okta[Okta OIDC]
  API -->|Check repos/tags| ECR[AWS ECR]
```

### Containers (flowchart)
```mermaid
flowchart LR
  subgraph ImgForge
    API[API Server\nNestJS]
    Audit[Audit Log\nIn-memory store]
  end
  API -->|Emit audit events| Audit
  API -->|OIDC token validation| Okta[Okta]
  API -->|Repository/tag checks| ECR[ECR]
```

### Components (flowchart)
```mermaid
flowchart TB
  subgraph API[ImgForge API]
    Auth[Auth Module]
    Image[Image Module]
    Deps[Dependency Module]
    Params[Parameter Module]
    Build[Build Module]
    Registry[Registry Module]
    Hub[Hub Module]
    Audit[Audit Module]
  end
  Auth -->|Emits auth events| Hub
  Image -->|Repo checks| Registry
  Deps -->|Reads images| Image
  Params -->|Reads images| Image
  Build -->|Reads image state| Image
  Build -->|Tag checks| Registry
  Hub -->|Records events| Audit
```

### Module Dependency Graph (simple)
```mermaid
graph TD
  Auth-->Hub
  Image-->Registry
  Image-->Hub
  Dependency-->Image
  Dependency-->Hub
  Parameter-->Image
  Parameter-->Hub
  Build-->Image
  Build-->Registry
  Build-->Hub
  Hub-->Audit
```

### Sequence: Patching Cycle
```mermaid
sequenceDiagram
actor Dev
participant API
participant Registry
participant Audit

Dev->>API: PATCH /images/:id (reason)
API->>Registry: Verify repository exists
Registry-->>API: ok
API->>Audit: record image.patched
API-->>Dev: patched image state
```

### Sequence: Build Plan + Apply
```mermaid
sequenceDiagram
actor Dev
participant API
participant Registry
participant Audit

Dev->>API: POST /builds/plan (imageId, tag)
API->>Audit: record build.planned
API-->>Dev: plan
Dev->>API: POST /builds/apply/:id
API->>Registry: check tag exists
Registry-->>API: not found
API->>Audit: record build.started
API->>Audit: record build.completed
API-->>Dev: build status
```

### Activity Flow: Image Lifecycle
```mermaid
flowchart LR
  A[Create Image] --> B[Set Parameters]
  B --> C[Add Dependencies]
  C --> D[Plan Build]
  D --> E[Apply Build]
  E --> F[Patch Image]
```

### State Diagram: Image Status
```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> ready
  ready --> patched
  ready --> deleted
  patched --> ready
  patched --> deleted
```

### ER Diagram: Core Data Model
```mermaid
erDiagram
  IMAGE ||--o{ PARAMETER : has
  IMAGE ||--o{ DEPENDENCY : "from"
  IMAGE ||--o{ BUILD_PLAN : "planned for"
  IMAGE {
    string id
    string name
    string repository
    string status
  }
  PARAMETER {
    string id
    string imageId
    string key
    string value
  }
  DEPENDENCY {
    string id
    string fromImageId
    string toImageId
    string tag
  }
  BUILD_PLAN {
    string id
    string imageId
    string tag
    string status
  }
```

## Local-only integrations
- **Okta**: `MockOktaClient` accepts any non-empty token.
- **ECR**: `MockEcrClient` always reports repositories/tags as existing.

You can replace these with real integrations by swapping providers in modules.

## API overview
- `GET /auth/validate`
- `GET /images`, `POST /images`, `PATCH /images/:id`, `DELETE /images/:id`
- `GET /dependencies`, `POST /dependencies`, `DELETE /dependencies/:id`
- `GET /parameters`, `POST /parameters`, `PATCH /parameters/:id`, `DELETE /parameters/:id`
- `GET /builds`, `POST /builds/plan`, `POST /builds/apply/:id`
- `GET /audit`

Swagger UI is available at `http://localhost:3000/swagger`.

## Patching cycle (API-only flow)
```bash
# 1) Create an image
curl -X POST http://localhost:3000/images \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer demo' \\
  -d '{\"name\":\"base-runtime\",\"repository\":\"public.ecr.aws/demo/base-runtime\"}'

# 2) Add a parameter
curl -X POST http://localhost:3000/parameters \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer demo' \\
  -d '{\"imageId\":\"<image-id>\",\"key\":\"NODE_ENV\",\"value\":\"production\"}'

# 3) Plan a build
curl -X POST http://localhost:3000/builds/plan \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer demo' \\
  -d '{\"imageId\":\"<image-id>\",\"tag\":\"sha-1a2b3c4\"}'

# 4) Apply the build
curl -X POST http://localhost:3000/builds/apply/<plan-id> \\
  -H 'Authorization: Bearer demo'

# 5) Patch the image (record patch intent + audit)
curl -X PATCH http://localhost:3000/images/<image-id> \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer demo' \\
  -d '{\"reason\":\"security patch rollout\"}'
```

## Run locally
```bash
nvm use
npm install
npm run start:dev
```

## Environment
Copy `.env.example` to `.env` if you want to override defaults.

### Auth behavior
- Local bypass is enabled only when `NODE_ENV=local`.
- For real Okta validation, set `NODE_ENV` to anything else (e.g., `development`) and fill in:
  - `OKTA_ISSUER=CHANGEME`
  - `OKTA_CLIENT_ID=CHANGEME`
  - `OKTA_AUDIENCE=CHANGEME`
