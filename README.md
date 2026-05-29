# NestJS ABAC — Attribute-Based Access Control

A production-style NestJS application that demonstrates **real ABAC** (not role-only RBAC) using **Policies**, **Policy Handlers**, **Abilities**, and **dynamic rules** stored in SQLite.

---

## Table of contents

1. [What this application does](#what-this-application-does)
2. [RBAC vs ABAC](#rbac-vs-abac)
3. [Core vocabulary](#core-vocabulary)
4. [Application structure](#application-structure)
5. [Database design](#database-design)
6. [How data flows through the app](#how-data-flows-through-the-app)
7. [Guards — authentication vs authorization](#guards--authentication-vs-authorization)
8. [How ABAC evaluation works](#how-abac-evaluation-works)
9. [Module-by-module breakdown](#module-by-module-breakdown)
10. [API routes](#api-routes)
11. [Running the project](#running-the-project)

---

## What this application does

| Layer | Responsibility |
|-------|----------------|
| **Auth** | Register, login, issue JWT |
| **User** | CRUD on user records |
| **Authorization** | Decide *who may do what* using attributes (role, department, ownership, resource state) |

Every protected HTTP request passes through **two global guards** before the controller runs:

1. **JwtAuthGuard** — *Who are you?* (authentication)
2. **PoliciesGuard** — *What may you do?* (authorization / ABAC)

Controllers stay thin: they declare **which policy handlers** apply via `@CheckPolicies()`, not `if (role === 'ADMIN')` blocks.

---

## RBAC vs ABAC

```mermaid
flowchart LR
  subgraph RBAC["RBAC (role only)"]
    R[Role: ADMIN] --> P[Permission: delete user]
  end

  subgraph ABAC["ABAC (this project)"]
    A1[Role: ADMIN] --> D{Decision}
    A2[Department: engineering] --> D
    A3[Resource.department: engineering] --> D
    A4[Action: delete] --> D
    A5[Resource.isActive: true] --> D
    D --> P2[Allow or Deny]
  end
```

| | RBAC | ABAC |
|---|------|------|
| Primary input | Role name | Many **attributes** |
| Example rule | "ADMIN can delete users" | "ADMIN can delete users **in their department** when **resource.isActive**" |
| Flexibility | Coarse | Fine-grained, context-aware |
| In this repo | `role` is **one** attribute among others | `role` + `department` + `id` (ownership) + `isActive` + `action` + `subject` |

---

## Core vocabulary

Understanding these terms is required to read the authorization code.

### Action

**What** the caller is trying to do to a resource.

Defined in `src/common/enums/action.enum.ts`:

| Value | Meaning |
|-------|---------|
| `read` | View resource(s) |
| `create` | Create a new resource |
| `update` | Modify an existing resource |
| `delete` | Remove a resource |
| `manage` | Full control (used for SUPER_ADMIN) |

Routes declare the action with `@PolicyAction(Action.Read, Subject.User)`.

Example: `PATCH /users/3` → action = **`update`**.

---

### Subject

**Which type of resource** the action applies to. Not “school subject” — in access control, **subject** means the *object being accessed* (the resource class).

Defined in `src/common/enums/subject.enum.ts`:

| Value | Meaning in this app |
|-------|---------------------|
| `User` | A row in the `users` table / user API |
| `Policy` | A row in the `policy_rules` table / `/policies` API |
| `all` | Wildcard — any subject (SUPER_ADMIN) |

Example: `GET /users/3` → subject = **`User`**.

Together, **action + subject** form the permission question:

> *“May this user perform **update** on **User** #3?”*

---

### Resource

The **specific instance** being accessed (optional in context).

For `GET /users/3`, `PoliciesGuard` loads `User` id `3` from the database and attaches it to `PolicyContext.resource`. Handlers compare attributes:

- `resource.department` vs `user.department`
- `resource.id` vs `user.id` (ownership)

For `GET /users` (list), there is no `:id` → `resource` is `undefined`; list filtering happens in `UserService.findAll()`.

---

### PolicyContext

A bundle of everything needed for one authorization decision (`src/authorization/interfaces/policy-context.interface.ts`):

```typescript
{
  user: AuthenticatedUser,   // actor attributes (from JWT + DB)
  action: Action,            // e.g. read, update
  subject: Subject,          // e.g. User
  resource?: User,           // target entity, if :id present
  request: Request,          // HTTP context
}
```

---

### Policy Handler

A small class that answers: *“Does this specific rule allow access?”*

Handlers are chained on a route. **First handler that returns `true` wins.**

| Handler | Checks |
|---------|--------|
| `SuperAdminPolicyHandler` | `user.role === SUPER_ADMIN` |
| `DepartmentPolicyHandler` | ADMIN + same department as resource |
| `OwnershipPolicyHandler` | USER + `user.id === resource.id` |
| `AbilityPolicyHandler` | Delegates to `AppAbility.can()` |

---

### AppAbility

Built per request by `AbilityFactory` from the actor’s attributes. Encodes **static** rules (code). Method `can(action, subject, resource?)` returns boolean.

Dynamic rules live in the **`policy_rules`** table and are evaluated by `PolicyEvaluationService` if all handlers return false.

---

### Decorators (route metadata)

| Decorator | Purpose |
|-----------|---------|
| `@Public()` | Skip JWT (login/register) |
| `@CheckPolicies(...handlers)` | Which handlers to run |
| `@PolicyAction(action, subject)` | What is being attempted |
| `@CurrentUser()` | Inject `request.user` into controller param |

---

## Application structure

```
abac/
├── data/
│   └── abac.sqlite                 # SQLite file (created at runtime)
├── src/
│   ├── main.ts                     # Bootstrap, ValidationPipe, Swagger
│   ├── app.module.ts               # Root module, TypeORM, global guards
│   │
│   ├── config/
│   │   └── swagger.config.ts       # OpenAPI / Swagger UI setup
│   │
│   ├── common/
│   │   ├── enums/
│   │   │   ├── action.enum.ts      # read, create, update, delete, manage
│   │   │   ├── subject.enum.ts     # User, Policy, all
│   │   │   └── role.enum.ts        # SUPER_ADMIN, ADMIN, USER
│   │   ├── types/
│   │   │   ├── authenticated-user.type.ts
│   │   │   ├── jwt-payload.type.ts
│   │   │   └── express.d.ts
│   │   └── dto/
│   │       └── delete-response.dto.ts
│   │
│   ├── auth/                       # MODULE 1 — Authentication
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts      # POST /auth/register, /auth/login
│   │   ├── auth.service.ts
│   │   ├── dto/
│   │   ├── guards/
│   │   │   └── jwt-auth.guard.ts   # Global guard #1
│   │   └── strategies/
│   │       └── jwt.strategy.ts     # Validates JWT, loads user from DB
│   │
│   ├── user/                       # MODULE 2 — Users
│   │   ├── user.module.ts
│   │   ├── user.controller.ts      # GET/PATCH/DELETE /users
│   │   ├── user.service.ts         # Business logic + attribute-scoped lists
│   │   ├── entities/
│   │   │   └── user.entity.ts      # TypeORM → users table
│   │   └── dto/
│   │
│   ├── authorization/              # MODULE 3 — ABAC
│   │   ├── authorization.module.ts
│   │   ├── policy-rule.controller.ts  # CRUD /policies (SUPER_ADMIN)
│   │   ├── ability/
│   │   │   ├── app-ability.ts      # Static attribute rules
│   │   │   └── ability.factory.ts
│   │   ├── policies/
│   │   │   ├── policy.factory.ts
│   │   │   ├── policy-handlers.constants.ts
│   │   │   └── handlers/           # SuperAdmin, Department, Ownership, Ability
│   │   ├── guards/
│   │   │   └── policies.guard.ts   # Global guard #2
│   │   ├── decorators/
│   │   ├── services/
│   │   │   ├── policy-evaluation.service.ts  # Dynamic DB rules
│   │   │   └── policy-rule.service.ts
│   │   ├── entities/
│   │   │   └── policy-rule.entity.ts
│   │   ├── interfaces/
│   │   └── dto/
│   │
│   └── database/
│       ├── database.module.ts
│       └── seed.service.ts         # Demo users + sample policy_rules
│
├── package.json
└── README.md
```

### Module dependency graph

```mermaid
flowchart TB
  App[AppModule]
  App --> Config[ConfigModule]
  App --> ORM[TypeORM SQLite]
  App --> UserMod[UserModule]
  App --> AuthMod[AuthModule]
  App --> AuthzMod[AuthorizationModule]
  App --> DbMod[DatabaseModule]

  AuthMod --> UserMod
  AuthzMod --> UserMod
  DbMod --> UserMod

  App --> G1[JwtAuthGuard - global]
  App --> G2[PoliciesGuard - global]
```

---

## Database design

SQLite database path: `data/abac.sqlite` (configurable via `DATABASE_PATH`).

TypeORM `synchronize: true` creates/updates tables on startup (demo only; use migrations in production).

### Entity-relationship diagram

```mermaid
erDiagram
  users {
    int id PK
    string name
    string email UK
    string password
    string role
    string department
    boolean isActive
    datetime createdAt
  }

  policy_rules {
    int id PK
    string name
    string action
    string subject
    json conditions
    boolean isActive
    datetime createdAt
    datetime updatedAt
  }
```

There is **no foreign key** between tables. Authorization links them **logically** at runtime through attributes and enums (`action`, `subject`), not SQL joins.

---

### Table: `users`

| Column | Type | Role in ABAC |
|--------|------|----------------|
| `id` | integer PK | **Ownership** — compared to actor `id` |
| `name` | string | Display only |
| `email` | string unique | Login identifier |
| `password` | string | Bcrypt hash; never exposed in API |
| `role` | enum string | Actor attribute: `SUPER_ADMIN`, `ADMIN`, `USER` |
| `department` | string | **Department scope** for ADMIN rules |
| `isActive` | boolean | Resource attribute; inactive users blocked from updates |
| `createdAt` | datetime | Audit |

**How the app uses it:**

| Component | Usage |
|-----------|--------|
| `AuthService` | Create user on register; validate password on login |
| `JwtStrategy` | Reload user by `sub` from JWT — fresh `role`, `department`, `isActive` |
| `PoliciesGuard` | Load target user as `PolicyContext.resource` for `:id` routes |
| `UserService.findAll` | Filter rows by actor role (all / department / self) |
| `AppAbility` | Compare `resource.department`, `resource.id`, `resource.isActive` |

---

### Table: `policy_rules`

| Column | Type | Role in ABAC |
|--------|------|----------------|
| `id` | integer PK | Rule identifier |
| `name` | string | Human-readable label |
| `action` | string | Must match `PolicyContext.action` (`read`, `update`, …) |
| `subject` | string | Must match `PolicyContext.subject` (`User`, `Policy`) |
| `conditions` | JSON | Attribute matchers (see below) |
| `isActive` | boolean | Inactive rules are ignored |
| `createdAt`, `updatedAt` | datetime | Audit |

**Example `conditions` JSON:**

```json
{ "role": "ADMIN", "sameDepartment": true }
{ "role": "USER", "isOwner": true }
```

**How the app uses it:**

| Component | Usage |
|-----------|--------|
| `SeedService` | Inserts demo rules on first boot |
| `PolicyRuleService` | CRUD via `/policies` (SUPER_ADMIN) |
| `PolicyEvaluationService` | After handlers fail, load matching rules and evaluate `conditions` against `PolicyContext` |

Supported condition keys in `PolicyEvaluationService`:

| Key | Meaning |
|-----|---------|
| `role` | Actor role must equal value |
| `sameDepartment` | `resource.department === user.department` |
| `isOwner` | `resource.id === user.id` |
| `department` | Actor or resource department matches |
| `resourceActive` | Target user must be active |

---

## How data flows through the app

### End-to-end: login → protected request

```mermaid
sequenceDiagram
  participant C as Client
  participant AC as AuthController
  participant AS as AuthService
  participant DB as SQLite
  participant UC as UserController
  participant JG as JwtAuthGuard
  participant JS as JwtStrategy
  participant PG as PoliciesGuard
  participant PH as Policy Handlers

  C->>AC: POST /auth/login { email, password }
  AC->>AS: login()
  AS->>DB: find user by email
  AS->>AS: bcrypt.compare(password)
  AS->>AS: jwt.sign({ sub, role, department })
  AS-->>C: { user, accessToken }

  C->>UC: GET /users/3 Authorization Bearer token
  UC->>JG: canActivate?
  alt route is @Public()
    JG-->>UC: true (skip)
  else protected
    JG->>JS: validate JWT payload
    JS->>DB: findById(sub)
    JS-->>JG: AuthenticatedUser on request.user
    JG-->>UC: true
  end

  UC->>PG: canActivate?
  PG->>PG: read @PolicyAction, @CheckPolicies
  PG->>DB: load User #3 as resource
  PG->>PG: build PolicyContext
  PG->>PH: run handlers in order
  alt handler returns true
    PH-->>PG: allowed
    PG-->>UC: true
    UC->>DB: findById(3)
    UC-->>C: 200 UserResponseDto
  else all handlers false
    PG->>DB: evaluate policy_rules
    alt dynamic rule matches
      PG-->>UC: true
    else
      PG-->>C: 403 Forbidden
    end
  end
```

---

### ABAC decision pipeline (PoliciesGuard)

```mermaid
flowchart TD
  Start[HTTP Request] --> JWT{JwtAuthGuard}
  JWT -->|@Public| Ctrl[Controller]
  JWT -->|Invalid token| E401[401 Unauthorized]
  JWT -->|Valid| PG{PoliciesGuard}

  PG --> Meta[Read metadata:<br/>@CheckPolicies<br/>@PolicyAction]
  Meta --> Empty{Handlers<br/>empty?}
  Empty -->|Yes| Ctrl
  Empty -->|No| Load[Load resource from DB if :id]
  Load --> Ctx[Build PolicyContext]
  Ctx --> Ability[AbilityFactory → AppAbility]
  Ability --> Loop[For each PolicyHandler]
  Loop --> H{handler.handle?}
  H -->|true| Ctrl
  H -->|false| Next{More handlers?}
  Next -->|Yes| Loop
  Next -->|No| Dyn[PolicyEvaluationService<br/>dynamic policy_rules]
  Dyn --> D{Match?}
  D -->|Yes| Ctrl
  D -->|No| E403[403 Forbidden]

  Ctrl --> Svc[Service / DB]
  Svc --> Resp[HTTP Response]
```

---

### Policy handler chain (example: `GET /users/3`)

```mermaid
flowchart LR
  subgraph Handlers["@CheckPolicies order"]
    H1[SuperAdminPolicyHandler]
    H2[DepartmentPolicyHandler]
    H3[OwnershipPolicyHandler]
    H4[AbilityPolicyHandler]
  end

  Ctx[PolicyContext<br/>action: read<br/>subject: User<br/>resource: User#3] --> H1
  H1 -->|SUPER_ADMIN?| Allow[Allow ✓]
  H1 -->|no| H2
  H2 -->|ADMIN + same dept?| Allow
  H2 -->|no| H3
  H3 -->|USER + owner?| Allow
  H3 -->|no| H4
  H4 -->|ability.can?| Allow
  H4 -->|no| Dyn[Dynamic DB rules]
  Dyn -->|match| Allow
  Dyn -->|no| Deny[403 Deny ✗]
```

---

## Guards — authentication vs authorization

Both guards are registered globally in `app.module.ts`:

```typescript
{ provide: APP_GUARD, useClass: JwtAuthGuard },
{ provide: APP_GUARD, useClass: PoliciesGuard },
```

Nest runs them **in registration order**.

### 1. JwtAuthGuard (`src/auth/guards/jwt-auth.guard.ts`)

| Question | Answer |
|----------|--------|
| **Purpose** | Authentication — verify identity |
| **Extends** | Passport `AuthGuard('jwt')` |
| **On success** | Sets `request.user` (`AuthenticatedUser`) |
| **On failure** | `401 Unauthorized` |
| **Skips when** | Route has `@Public()` |

**JwtStrategy** (`src/auth/strategies/jwt.strategy.ts`):

1. Extract Bearer token from `Authorization` header.
2. Verify signature and expiry.
3. Read `sub` (user id) from payload.
4. Load **full user from database** (not trust JWT alone for `isActive` / `department`).
5. Return `AuthenticatedUser` attached to the request.

**JWT payload shape:**

```json
{
  "sub": 3,
  "email": "alice@demo.com",
  "role": "USER",
  "department": "engineering",
  "iat": 1717000000,
  "exp": 1717086400
}
```

---

### 2. PoliciesGuard (`src/authorization/guards/policies.guard.ts`)

| Question | Answer |
|----------|--------|
| **Purpose** | Authorization — verify permission |
| **Requires** | `request.user` already set by JwtAuthGuard |
| **On success** | Request continues to controller |
| **On failure** | `403 Forbidden` |
| **Skips when** | Route has no `@CheckPolicies()` handlers (empty list) |

**Step-by-step inside `canActivate`:**

1. Read handler class list from `@CheckPolicies()` via `Reflector`.
2. If empty → allow (e.g. only JWT needed, or public flow already passed).
3. Read `action` and `subject` from `@PolicyAction()`.
4. If `subject === User` and URL has `:id` → load that user as `resource`.
5. Build `PolicyContext`.
6. Create `AppAbility` for the actor.
7. Resolve handler classes from DI via `PolicyFactory`.
8. Run each handler; return `true` on first success.
9. Else call `PolicyEvaluationService` for DB rules.
10. If still no match → throw `403`.

**Why two guards?**

Mixing authentication and authorization in one place leads to duplicated logic and hard-to-test controllers. Separation matches industry practice and keeps ABAC rules in the authorization module only.

---

## How ABAC evaluation works

### Static rules (`AppAbility`)

Built in code when the actor is known:

| Actor role | Rule summary |
|------------|----------------|
| **SUPER_ADMIN** | `manage` + `all` subjects — full access |
| **ADMIN** | `read` / `update` / `delete` on `User` when `resource.department === actor.department`; can `read` list without resource |
| **USER** | `read` / `update` on `User` only when `resource.id === actor.id` |

Extra checks in `can()`:

- Inactive actor → always deny.
- Inactive resource → deny updates/deletes (read may still be allowed).

---

### Dynamic rules (`policy_rules` table)

SUPER_ADMIN manages rules via `POST /policies`. At runtime, `PolicyEvaluationService`:

1. Finds active rules where `action` and `subject` match the context.
2. Evaluates each rule’s `conditions` object against actor + resource attributes.
3. Returns `true` if **any** rule matches.

This allows changing behavior **without redeploying** handler code.

---

### Data-layer filtering (`UserService.findAll`)

Even when ABAC allows “read users”, the **result set** is scoped:

| Role | Rows returned |
|------|----------------|
| SUPER_ADMIN | All users |
| ADMIN | Users where `department = actor.department` |
| USER | Only own row |

Authorization (guards) and data scoping (service) work together.

---

## Module-by-module breakdown

### Auth module

```
auth/
├── auth.controller.ts    → HTTP: register, login
├── auth.service.ts       → Hash password, sign JWT
├── jwt.strategy.ts       → Passport validation
└── jwt-auth.guard.ts     → Global authentication guard
```

- **Register:** creates `users` row, returns user DTO + token.
- **Login:** validates credentials, checks `isActive`, returns token.
- Does **not** contain ABAC logic.

---

### User module

```
user/
├── user.controller.ts    → Routes + @CheckPolicies + @PolicyAction
├── user.service.ts       → CRUD + attribute-based list filtering
└── user.entity.ts        → maps to users table
```

- Controllers never check roles directly.
- Update DTO fields restricted by actor role inside service (e.g. USER cannot change `role`).

---

### Authorization module

```
authorization/
├── guards/policies.guard.ts
├── ability/app-ability.ts + ability.factory.ts
├── policies/handlers/*.ts
├── services/policy-evaluation.service.ts
├── services/policy-rule.service.ts
├── policy-rule.controller.ts
└── decorators/*.ts
```

Heart of ABAC: handlers, ability, dynamic evaluation, policy CRUD.

---

### Database module

```
database/
└── seed.service.ts
```

On startup, seeds demo users and sample `policy_rules` if tables are empty.

**Demo credentials (password for all: `Password123!`):**

| Email | Role | Department |
|-------|------|------------|
| super@demo.com | SUPER_ADMIN | hq |
| admin-eng@demo.com | ADMIN | engineering |
| alice@demo.com | USER | engineering |
| bob@demo.com | USER | sales |

---

## API routes

| Method | Path | Auth | ABAC |
|--------|------|------|------|
| POST | `/auth/register` | Public | — |
| POST | `/auth/login` | Public | — |
| GET | `/users` | JWT | `listUsers` handlers |
| GET | `/users/:id` | JWT | `userResource` handlers |
| PATCH | `/users/:id` | JWT | `userResource` handlers |
| DELETE | `/users/:id` | JWT | `userResource` handlers |
| GET/POST/PATCH/DELETE | `/policies` | JWT | `managePolicies` (SUPER_ADMIN) |

---

## Running the project

```bash
npm install
npm run start:dev
```

| URL | Description |
|-----|-------------|
| http://localhost:3000 | API base |
| http://localhost:3000/api/docs | Swagger UI |
| http://localhost:3000/api/docs-json | OpenAPI JSON |

### Swagger workflow

1. `POST /auth/login` with a demo user.
2. Copy `accessToken`.
3. Click **Authorize** → paste token.
4. Call protected endpoints.

### Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | HTTP port |
| `JWT_SECRET` | `abac-demo-secret` | Signing key |
| `JWT_EXPIRES_IN` | `1d` | Token lifetime |
| `DATABASE_PATH` | `data/abac.sqlite` | SQLite file path |

---

## Mental model (summary)

```mermaid
mindmap
  root((ABAC Request))
    Authentication
      JwtAuthGuard
      JWT Bearer token
      JwtStrategy loads user
    Authorization
      PoliciesGuard
      Action what
      Subject which type
      Resource which instance
      Policy Handlers
      AppAbility static
      policy_rules dynamic
    Data
      users table
      policy_rules table
      UserService filtering
```

**Action** = verb (read, update, …).  
**Subject** = noun type (User, Policy).  
**Resource** = specific row being touched.  
**Guards** = authenticate first, authorize second.  
**Handlers + Ability + DB rules** = combine attributes until allow or deny.

That is the full structure of how this application works.
