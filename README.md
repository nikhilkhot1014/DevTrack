# DevTrack: Developer Task Management System

DevTrack is a full-stack web application that helps developers keep track of their work. Users create an account, sign in and manage a **private** list of tasks with a status, a priority and a due date. A dashboard summarises progress at a glance.

It is built with the MERN stack (MongoDB, Express.js, React, Node.js) for the **Frigga Cloud Labs Software Developer Intern technical assessment**.

**Author:** TODO: your full name · **GitHub:** [nikhilkhot1014](https://github.com/nikhilkhot1014) · **Repository:** https://github.com/nikhilkhot1014/DevTrack

---

## Table of contents

1. [The problem it solves](#1-the-problem-it-solves)
2. [Features](#2-features)
3. [Technologies used](#3-technologies-used)
4. [Application architecture](#4-application-architecture)
5. [Project structure](#5-project-structure)
6. [Data models](#6-data-models)
7. [API reference](#7-api-reference)
8. [How the key parts work](#8-how-the-key-parts-work)
9. [Security decisions](#9-security-decisions)
10. [How it was built](#10-how-it-was-built)
11. [Setup and installation](#11-setup-and-installation)
12. [Running the application](#12-running-the-application)
13. [Testing and debugging](#13-testing-and-debugging)
14. [AI development experience](#14-ai-development-experience)
15. [Known limitations](#15-known-limitations)
16. [Future improvements](#16-future-improvements)
17. [Screenshots](#17-screenshots)
18. [Troubleshooting](#18-troubleshooting)

---

## 1. The problem it solves

Developers juggle bug fixes, features, reviews and deadlines, and these tend to end up scattered across notes, chat messages and memory. DevTrack gives each developer one personal place to record tasks, rank them by priority, set due dates and see at a glance what is pending, in progress or done.

**Core user workflow**

1. Register an account, or sign in.
2. Land on the dashboard and see task counts and the latest tasks.
3. Open **My Tasks** to create, edit, search, filter and delete tasks.
4. Log out. Another user on the same machine sees only their own data.

---

## 2. Features

**Authentication and access control**
- Registration with name, email, password and password confirmation
- Login with JWT-based sessions that survive a page refresh
- Passwords hashed with bcrypt and never returned by the API
- Protected routes on both the frontend and the backend
- Automatic redirect to the login page when a token is missing, invalid or expired

**Task management**
- Create, view, edit and delete tasks
- Fields: title (required, max 100 characters), description, status (Pending, In Progress, Completed), priority (Low, Medium, High) and an optional due date
- Search by title or description
- Filter by status and by priority
- Live "Showing X of Y tasks" counter

**Dashboard**
- Total, Completed, Pending and In Progress counts
- The five most recent tasks

**Quality**
- Server-side validation with clear error messages
- A consistent JSON response format for every endpoint
- Loading, empty and error states in the interface
- Each user can read and change only their own tasks

---

## 3. Technologies used

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router 7, Axios |
| Backend | Node.js, Express 5 (ES modules) |
| Database | MongoDB with Mongoose 9 |
| Authentication | JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| Testing | Node's built-in test runner (`node:test`) and Supertest |
| Dev tooling | nodemon, Oxlint, VS Code, Git, MongoDB Compass, PowerShell |
| AI assistance | Code0 VS Code extension, plus other tools disclosed in [section 14](#14-ai-development-experience) |

---

## 4. Application architecture

```mermaid
flowchart LR
  subgraph Browser["Browser: React + Vite"]
    UI["Pages and components"]
    CTX["AuthContext (session in localStorage)"]
    AX["Axios instance + interceptors"]
    UI --> CTX
    UI --> AX
  end

  subgraph Server["Node.js + Express"]
    R["Routes: /api/auth and /api/tasks"]
    MW["protect middleware (verifies JWT)"]
    C["Controllers (validation, ownership checks)"]
    M["Mongoose models: User, Task"]
    R --> MW --> C --> M
  end

  DB[("MongoDB: devtrack")]

  AX -- "HTTP/JSON + Authorization: Bearer token" --> R
  M --> DB
```

**How a protected request flows**

1. The user signs in. The server checks the password with bcrypt and returns a signed JWT.
2. The React app stores the session, and the Axios request interceptor adds `Authorization: Bearer <token>` to every call.
3. The `protect` middleware verifies the token, loads the user and attaches it to `req.user`.
4. Controllers always query with `{ user: req.user._id }`, so a user can never reach another user's tasks. Asking for someone else's task returns `404`.
5. If the server answers `401`, the Axios response interceptor clears the session and redirects to `/login`.

---

## 5. Project structure

```
DevTrack/
├── client/                      # React frontend
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx       # Page title, user initials, logout
│       │   ├── Sidebar.jsx      # Navigation and user profile
│       │   ├── ProtectedRoute.jsx
│       │   ├── TaskForm.jsx     # Create / edit form
│       │   └── TaskCard.jsx     # One task in the list
│       ├── context/
│       │   └── AuthContext.jsx  # Login, register, logout, session state
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Tasks.jsx        # Task list, search, filters, state
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       ├── services/
│       │   └── api.js           # Axios instance and API functions
│       ├── App.jsx              # Routes and layout
│       └── main.jsx
└── server/                      # Express backend
    ├── config/db.js             # MongoDB connection
    ├── controllers/
    │   ├── authController.js    # register, login, getMe
    │   └── taskController.js    # Task CRUD with ownership checks
    ├── middleware/
    │   └── authMiddleware.js    # protect: JWT verification
    ├── models/
    │   ├── User.js
    │   └── Task.js
    ├── routes/
    │   ├── authRoutes.js
    │   └── taskRoutes.js
    ├── tests/api.test.js        # Automated API tests
    ├── .env.example
    └── server.js                # App setup, error handling, startup
```

---

## 6. Data models

**User**

| Field | Type | Rules |
|---|---|---|
| name | String | required, trimmed, max 50 characters |
| email | String | required, unique, lowercase, valid format |
| password | String | required, min 6 characters, stored as a bcrypt hash, excluded from queries by default |
| createdAt / updatedAt | Date | automatic timestamps |

**Task**

| Field | Type | Rules |
|---|---|---|
| user | ObjectId (ref User) | required, indexed, set by the server only |
| title | String | required, trimmed, max 100 characters |
| description | String | optional, default empty |
| status | String | `Pending` (default), `In Progress`, `Completed` |
| priority | String | `Low`, `Medium` (default), `High` |
| dueDate | Date | optional, default null |
| createdAt / updatedAt | Date | automatic timestamps |

---

## 7. API reference

Base URL: `http://localhost:5000/api`

Every response has the shape `{ "success": true | false, "message": "...", "data": ... }`.

### Authentication

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | No | Create an account. Body: `name`, `email`, `password` |
| POST | `/auth/login` | No | Sign in. Body: `email`, `password` |
| GET | `/auth/me` | Yes | Return the current user |

`register` and `login` return `data: { _id, name, email, token }`.

### Tasks (all require `Authorization: Bearer <token>`)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | List the signed-in user's tasks, newest first |
| POST | `/tasks` | Create a task |
| GET | `/tasks/:id` | Get one of your tasks |
| PUT | `/tasks/:id` | Update one of your tasks |
| DELETE | `/tasks/:id` | Delete one of your tasks |

### Status codes used

| Code | Meaning |
|---|---|
| 200 / 201 | Success / created |
| 400 | Validation error or malformed id |
| 401 | Missing, invalid or expired token; wrong email or password |
| 404 | Task not found, **including tasks that belong to another user** |
| 409 | Email already registered |
| 500 | Unexpected server error (generic message, no internals leaked) |

### Example

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"secret123"}'

# Create a task using the token from the response
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title":"Write tests","priority":"High"}'
```

---

## 8. How the key parts work

**Registration and login (`authController.js`).** The controller checks that the inputs are non-empty strings, normalises the email to lowercase and rejects duplicates with `409`. The `User` model hashes the password in a `pre("save")` hook, so the plain text is never stored. Login loads the user with `.select("+password)` (the field is hidden by default), compares with `bcrypt.compare` and returns the same `401` message for an unknown email and a wrong password.

**Route protection (`authMiddleware.js`).** `protect` reads the `Authorization: Bearer` header, verifies the JWT with `JWT_SECRET`, loads the user from the database (without the password) and attaches it as `req.user`. A missing, malformed or expired token returns `401`. Loading the user from the database means a deleted account stops working immediately, even with a valid token.

**Task ownership (`taskController.js`).** The `user` field is set from `req.user._id` on the server and is never accepted from the client. Reads, updates and deletes all use `findOne` / `findOneAndUpdate` / `findOneAndDelete` with `{ _id, user: req.user._id }`, so another user's task simply does not match. Updates pass only whitelisted fields (`title`, `description`, `status`, `priority`, `dueDate`), which stops a client from reassigning a task to a different owner.

**Session handling on the client (`AuthContext.jsx` and `api.js`).** The context keeps the signed-in user in React state and in `localStorage` so a refresh does not log the user out. The Axios request interceptor reads the token and adds the `Authorization` header. The response interceptor clears the session and redirects to `/login` on any `401` from a non-auth request. `ProtectedRoute` redirects visitors without a session before any page renders.

**Task page (`Tasks.jsx`, `TaskForm.jsx`, `TaskCard.jsx`).** `Tasks.jsx` owns the state (task list, form values, filters, loading and error) and the API calls. `TaskForm` renders the create and edit form, and `TaskCard` renders one task with its edit and delete buttons. Search and filters run in the browser on the loaded list.

---

## 9. Security decisions

| Decision | Why |
|---|---|
| bcrypt hashing (10 rounds) | Passwords are never stored or logged in plain text |
| `select: false` on the password field | A query never returns the hash unless explicitly requested |
| Same message for wrong email and wrong password | Does not reveal which emails are registered |
| JWT with a configurable expiry | Sessions end automatically |
| Every task query filtered by `user` | One user cannot read or change another's data |
| `404` instead of `403` for foreign tasks | Does not confirm that another user's task id exists |
| Field whitelist on task updates | Clients cannot change a task's owner (mass-assignment protection) |
| Server refuses to start without `JWT_SECRET` and `MONGO_URI` | Avoids running with insecure defaults |
| Generic error handler | Stack traces and internals are not sent to the client |
| `.env` is git-ignored, `.env.example` is committed | Secrets stay out of the repository |

---

## 10. How it was built

The application was built in phases, and each phase was tested before the next one started.

**Phase 1: Environment and database.** Set up Node.js, VS Code, MongoDB Community Server, MongoDB Compass and `mongosh`. Verified the database by inserting and reading a test document in a `devtrack` database.

**Phase 2: Backend foundation.** Created the Express server with ES modules, the MongoDB connection and the `Task` model. Implemented the five CRUD endpoints with validation and consistent error responses.

**Phase 3: Frontend.** Created the React app with Vite. Built the layout (sidebar and navbar), the Dashboard (statistics and recent tasks) and the My Tasks page (form, search, filters, delete with confirmation), connected through a central Axios service.

**Phase 4: Authentication.** Added the `User` model, registration and login endpoints, bcrypt hashing, JWT generation and the `protect` middleware. On the frontend added `AuthContext`, the login and register pages, `ProtectedRoute`, logout and the token interceptor.

**Phase 5: Task ownership.** Added a `user` reference to `Task`, protected every task route and scoped every query to the signed-in user, with a field whitelist on updates.

**Phase 6: Refactoring and tests.** Split the large `Tasks.jsx` page into `TaskForm` and `TaskCard` components and added the automated API test suite.

**Phase 7: Documentation and delivery.** Wrote this README, captured screenshots and published the repository.

---

## 11. Setup and installation

**Requirements**

- Node.js 20 or newer
- MongoDB Community Server running locally (or a MongoDB Atlas connection string)
- Git

**1. Clone the repository**

```bash
git clone https://github.com/nikhilkhot1014/DevTrack.git
cd DevTrack
```

**2. Install dependencies**

```bash
cd server
npm install
cd ../client
npm install
```

**3. Configure the backend**

Copy `server/.env.example` to `server/.env` and set the values:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devtrack
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
```

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**4. (Optional) Configure the frontend**

The frontend calls `http://localhost:5000/api` by default. To change it, create `client/.env` containing `VITE_API_URL=<your api url>`.

---

## 12. Running the application

Use two terminals.

**Terminal 1: backend**

```bash
cd server
npm run dev
```

Wait for:

```
MongoDB connected successfully
DevTrack server running on port 5000
```

**Terminal 2: frontend**

```bash
cd client
npm run dev
```

Open **http://localhost:5173**, register an account and start adding tasks.

| Script | Where | Purpose |
|---|---|---|
| `npm run dev` | server | Start the API with auto-reload (nodemon) |
| `npm start` | server | Start the API with Node |
| `npm test` | server | Run the API test suite |
| `npm run dev` | client | Start the Vite dev server |
| `npm run build` | client | Create a production build |
| `npm run lint` | client | Lint the frontend code |

---

## 13. Testing and debugging

### Automated API tests

```bash
cd server
npm test
```

The tests use Node's built-in test runner with Supertest against a **separate** `devtrack_test` database that is wiped before and after the run. The suite refuses to run against any database whose name does not contain "test", so real data is never touched.

**Result:** TODO: add your real result from the terminal, for example "N tests, N passing, 0 failing".

| Area | What is checked |
|---|---|
| Registration | Success with no password in the response, duplicate email (409), missing fields and short password (400) |
| Login | Correct credentials, wrong password (401), `/auth/me` with a token |
| Route protection | No token (401), invalid token (401) |
| Task CRUD | Create, validation of title and status, list, fetch by id, malformed id (400), update |
| User isolation | A second user sees an empty list, gets 404 on read, edit and delete, cannot change task ownership, and the owner's task stays unchanged |
| Deletion | The owner can delete a task and it is gone afterwards |

### Manual workflow testing

Tested in the browser with both servers running:

- [x] Visiting `/` while logged out redirects to `/login`
- [x] Registration shows errors for mismatched passwords, short passwords and duplicate emails
- [x] Registering a new account lands on the dashboard with the correct name and initials
- [x] Wrong password on login shows an error
- [x] Creating, editing and deleting a task works and the dashboard counts update
- [x] Search and the status and priority filters narrow the list, and the "Showing X of Y" counter updates
- [x] Refreshing the page keeps the user signed in
- [x] Logging out and signing in as a second user shows none of the first user's tasks
- [x] MongoDB Compass shows bcrypt hashes (starting with `$2a$` or `$2b$`) and every task has a `user` id

TODO: untick (`[ ]`) any item above that you did not actually test.

### Bugs found and fixed

| # | Problem | Cause | Fix |
|---|---|---|---|
| 1 | `Cannot POST /api/auth/register` | The auth routes were not loaded, and an old server process on port 5000 kept answering | Fixed the cause in #2 and restarted cleanly after stopping the old process |
| 2 | Server crashed on startup after auth was added | The `User` model file was empty and misnamed (`Users.js`) while the code imported `User.js` | Recreated it as `models/User.js` with the full schema |
| 3 | Server refused to start | `JWT_SECRET` was missing from `.env` | Added `JWT_SECRET` and `JWT_EXPIRES_IN`, and added a startup check with a clear message |
| 4 | Any visitor could read, edit and delete every task | No authentication on task routes and no task owner | Added `protect` to all task routes, a `user` field on `Task` and `user`-scoped queries |
| 5 | A client could change a task's owner through `PUT` | `req.body` was passed straight to the update | Added a whitelist of editable fields |
| 6 | The frontend broke after API responses were wrapped as `{ success, message, data }` | The Axios auth functions expected a flat object | Updated them to read `response.data.data` |
| 7 | `ERR_CONNECTION_REFUSED` and "Found another Vite dev process" | Backend not running, and stale dev servers left over after restarts | Stopped old processes and ran one server per terminal |
| 8 | Raw database error messages could reach the client | Controllers returned `error.message` on server errors | Return generic messages for 500 errors and specific ones only for validation errors |

TODO: add any other bug you found and fixed yourself while testing, with its real cause and fix.

### Debugging approach

When something failed, the first checks were the terminal output of the server and of Vite, then the browser console and network tab, then the data in MongoDB Compass. Each fix was confirmed by repeating the exact steps that had failed.

---

## 14. AI development experience

This section describes how AI tools were used and what was verified independently.

### Code0 (required tool)

Tool used: the **Code0** VS Code extension.

TODO: Describe 3 to 5 development activities where you really used Code0. Copy this block for each one. Only include activities you performed and that Code0 actually answered.

**Activity 1: TODO title (for example "Security review of the authentication code")**
- **What I asked Code0:** TODO
- **How it helped:** TODO
- **What I independently verified:** TODO (for example "ran the tests", "checked the password hash in MongoDB", "read each changed file")
- **Final outcome:** TODO (what I kept, changed or rejected, and why)

**Activity 2: TODO**
- **What I asked Code0:** TODO
- **How it helped:** TODO
- **What I independently verified:** TODO
- **Final outcome:** TODO

**Activity 3: TODO**
- **What I asked Code0:** TODO
- **How it helped:** TODO
- **What I independently verified:** TODO
- **Final outcome:** TODO

TODO: If Code0 returned "Credit balance is too low" and blocked some or all usage, write that here, state that you contacted Frigga Cloud Labs on the date you sent the email, and describe only the work Code0 actually completed.

### Other AI assistance (disclosure)

TODO: Edit this paragraph to match what you actually used. A general-purpose AI assistant was used outside Code0 for planning the project phases, drafting and reviewing parts of the backend and frontend code, diagnosing setup and runtime errors, and drafting documentation. All generated code was read, run and tested locally before being kept.

### Done independently

- Choosing the project idea and scope
- Installing and configuring the environment (Node.js, MongoDB, VS Code)
- Running the application, testing every workflow in the browser and inspecting the data in MongoDB Compass
- Debugging the issues listed in [section 13](#bugs-found-and-fixed)
- Deciding what to keep, change or discard from any AI suggestion

---

## 15. Known limitations

- The JWT is stored in `localStorage`, which scripts can read if the site ever has a cross-site scripting flaw. An httpOnly cookie would be safer.
- No refresh tokens, "forgot password", email verification or account deletion.
- No rate limiting or account lockout on the login endpoint.
- CORS allows all origins, which suits local development but should be restricted in production.
- Search and filtering run in the browser on the full task list, which is fine for personal use but would need server-side pagination for large lists.
- The automated tests need a local MongoDB instance.
- No deployment configuration is included.

TODO: add anything else you noticed while testing.

---

## 16. Future improvements

- Server-side pagination, sorting and search
- Task tags, subtasks and comments
- A drag-and-drop status board (Kanban view)
- Email reminders for upcoming due dates
- Refresh tokens and httpOnly cookies
- Docker Compose setup and deployment to a cloud provider
- Frontend component tests and end-to-end tests

---

## 17. Screenshots

TODO: create a `screenshots/` folder in the repository, add your images and keep these file names (or edit the links).

| Screen | Image |
|---|---|
| Register page | ![Register](https://drive.google.com/file/d/1cUK4nD637uTQy6dLlbYDTiFClGx1MKfm/view?usp=sharing) |
| Login page | ![Login](https://drive.google.com/file/d/1cUK4nD637uTQy6dLlbYDTiFClGx1MKfm/view?usp=sharing) |
| Dashboard | ![Dashboard](https://drive.google.com/file/d/1NJvWQJKLm7noqq69IGAJCyy0BltOsM4o/view?usp=sharing) |
| My Tasks with filters | (https://drive.google.com/file/d/1aOdYZezF_Ss9eUl-axhTQUCrjwgkJEhV/view?usp=sharing) |
| Create / edit task form | ![Task form](https://drive.google.com/file/d/1rUgIOPJzSMuVvTERfyY_04EfdFtBoDBY/view?usp=sharing) |


**Demo video:** TODO: add a link, or delete this line.

---

## 18. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| "Unable to load tasks" or `ERR_CONNECTION_REFUSED` on port 5000 | Backend not running | Run `npm run dev` in `server` and wait for the two "connected" lines |
| Server exits with "MONGO_URI and JWT_SECRET must be configured" | Missing environment variables | Create `server/.env` from `.env.example` and set both |
| `MongoDB connection failed` | MongoDB service is not running | Start the MongoDB service (Windows: `Start-Service MongoDB`) |
| `EADDRINUSE` on port 5000 | An old server is still running | Stop the old process, then start again |
| "Found another Vite dev process" | Vite is already running | Use the running one, or stop it and restart |
| Blank page in the browser | A frontend runtime error | Open the browser console (F12) and read the Vite terminal |
| Signed out unexpectedly | The token expired (`JWT_EXPIRES_IN`) | Sign in again |
