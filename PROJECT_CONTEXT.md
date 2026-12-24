# PROJECT_CONTEXT.md

## 1. Project Overview

**Project Name:** CRM Sales Management System

**Project Type:** Full-stack web application

**Purpose:** Build a Customer Relationship Management (CRM) application to manage leads, customers, sales opportunities, and sales activities in one place.

The project is being developed using the MERN stack:

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js |
| API | Express.js |
| Database | MongoDB |
| ODM | Mongoose |

Follow `AGENTS.md` for all coding and implementation rules.

## 2. Main Goals

- Build a working full-stack CRM application.
- Keep the frontend component-based.
- Keep backend code organized into routes, controllers, models, middleware, and config.
- Integrate React pages with Express REST APIs.
- Store CRM data in MongoDB.
- Implement authentication and role-based access where required.
- Keep code simple enough to understand, maintain, and explain in an interview.

## 3. Proposed CRM Modules

The following is an initial suggested scope. Confirm requirements before implementing optional modules or adding complexity.

### Core modules
1. **Authentication**
   - Login and logout.
   - Protected application routes.
   - JWT-based authentication.
   - Password hashing.

2. **Dashboard**
   - Summary of leads, customers, and deals.
   - Sales pipeline overview.
   - Basic activity or follow-up summary.

3. **Lead Management**
   - Create, view, update, and delete leads.
   - Search, filter, sort, and pagination.
   - Lead status and priority.
   - Assign leads to users.
   - Store lead source and contact details.

4. **Contact / Customer Management**
   - Store customer and contact information.
   - View related lead or deal information where applicable.
   - Search and filter records.

5. **Deal / Sales Pipeline Management**
   - Create and update deals.
   - Track deal stage, expected revenue, and closing date.
   - Connect deals with leads or customers.
   - Display sales pipeline progress.

6. **Tasks and Follow-ups**
   - Create follow-up activities.
   - Set due dates and completion status.
   - Associate activities with leads, contacts, or deals.

### Possible roles
The following roles are suggestions, not finalized requirements:

- Admin
- Sales Manager
- Sales Executive

Role permissions must be confirmed before implementing role-specific restrictions.

## 4. Suggested Lead Fields

Confirm and adjust these fields based on the actual requirements:

- `firstName`
- `lastName`
- `email`
- `phone`
- `company`
- `source`
- `status`
- `priority`
- `assignedTo`
- `notes`
- `createdBy`

Use Mongoose references only where relationships are needed. Do not add fields simply because they appear in this initial proposal.

## 5. Suggested Sales Pipeline

A possible pipeline is:

`New → Contacted → Qualified → Proposal → Negotiation → Won / Lost`

The final stages and allowed transitions should be confirmed before implementation.

## 6. Frontend Structure

Use a component-based folder structure and preserve the actual structure once the project is initialized.

A possible starting structure is:

```text
client/
  src/
    components/
    pages/
    layouts/
    context/
    assets/
    App.jsx
    main.jsx
```

This is a suggestion, not permission to restructure an existing project. Keep page-specific components close to their pages when that improves clarity.

## 7. Backend Structure

Use the simple structure requested for the backend:

```text
server/
  controllers/
  models/
  routes/
  middleware/
  config/
  utils/
  server.js
```

Keep the request flow:

`Route → Middleware → Controller → Model → Response`

## 8. API Conventions

Use REST-style endpoints and clear resource names.

Possible examples:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/login` | Log in |
| GET | `/api/leads` | Get leads |
| POST | `/api/leads` | Create a lead |
| GET | `/api/leads/:id` | Get one lead |
| PUT | `/api/leads/:id` | Update a lead |
| DELETE | `/api/leads/:id` | Delete a lead |

These are proposed examples. The actual API routes must be recorded here when implemented.

Use a consistent response format:

```javascript
{
  success: true,
  message: "Leads fetched successfully",
  leads: []
}
```

Error response:

```javascript
{
  success: false,
  message: "Something went wrong"
}
```

## 9. Coding Style

- Follow `AGENTS.md`.
- Prefer simple React functional components and hooks.
- Use local state unless shared state is genuinely required.
- Use Redux Toolkit only when global state is justified.
- Use `async/await` for API calls and backend operations.
- Use straightforward Express controllers and Mongoose queries.
- Avoid unnecessary services, repositories, factories, and abstraction layers.
- Inspect existing files before changing them.
- Explain major changes before implementation and explain new backend request flows after implementation.

## 10. Current Project Decisions

| Topic | Current decision |
|---|---|
| Frontend | React.js |
| Backend | Node.js + Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Frontend architecture | Component-based |
| Backend architecture | Routes, controllers, models, middleware, config, utils |
| Coding style | Simple, readable, beginner-friendly |
| State management | Local state first; Redux Toolkit only when needed |
| Authentication | Implemented with bcryptjs, JWT, and browser localStorage token storage |
| CRM roles | `Admin`, `Sales Manager`, and `Sales Executive`; public registration defaults to Sales Executive so users cannot self-assign elevated roles |
| CRM modules | Initial scope proposed above; confirm before expanding |
| Dashboard summary | Implemented at `GET /api/dashboard/summary`; bearer token required and returned counts are scoped to records whose `createdBy` matches the authenticated user |

## 12. Phase 1 Authentication APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Create a Sales Executive account and return user plus token | Public |
| POST | `/api/auth/login` | Verify credentials and return user plus token | Public |
| GET | `/api/auth/me` | Return the current user's safe profile | Bearer token required |

Registration and login responses omit the password. API request flow is route → controller → User model → JSON response; `/me` adds authentication middleware before its controller.

## 13. Dashboard Summary API

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/api/dashboard/summary` | Return lead/customer counts, open deals, won revenue, and deal counts across the sales pipeline | Bearer token required |

The dashboard currently uses minimal `Lead`, `Customer`, and `Deal` models, each scoped by `createdBy`. Deal stages are `New`, `Contacted`, `Qualified`, `Proposal`, `Negotiation`, `Won`, and `Lost`. No CRUD endpoints for those models are implemented in this phase.

## 11. Important Notes for AI Agents

- Do not assume that every proposed module is approved.
- Do not invent completed functionality, API endpoints, database schemas, or test results.
- First inspect the actual repository.
- Update this file when important project decisions are confirmed.
- Update `DEVELOPMENT_PROGRESS.md` after meaningful implementation work.
- Follow `AGENTS.md` as the primary coding instruction file.
