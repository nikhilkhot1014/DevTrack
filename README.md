# DevTrack: Developer Task Management System

DevTrack is a full-stack MERN web app that helps developers keep track of their work. Users create an account, sign in and manage a **private** list of tasks with a status, priority and due date. A dashboard shows task counts and the latest tasks.

Built for the Frigga Cloud Labs Software Developer Intern technical assessment.

**Problem it solves:** developers juggle bug fixes, features and deadlines that end up scattered across notes and chats. DevTrack gives each developer one personal place to record, prioritise and track tasks.

**Author:** TODO: Nikhil Shivaji Khot · **Repository:** https://github.com/nikhilkhot1014/DevTrack

---

## Features

- Register and log in (bcrypt-hashed passwords, JWT sessions that survive a refresh)
- Protected routes on the frontend and backend
- Each user sees and edits only their own tasks
- Create, edit and delete tasks (title, description, status, priority, due date)
- Search, and filter by status and priority
- Dashboard with Total, Completed, Pending and In Progress counts and the latest tasks
- Validation and clear error messages on the server and in the UI

**User workflow:** register or log in, check the dashboard, manage tasks on the My Tasks page, log out. Another user sees none of these tasks.

---

## Technologies used

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| Testing | Node test runner, Supertest |
| Tools | VS Code, Git, MongoDB Compass, Code0 extension |

---

## Application architecture

```
React (Vite)  ──HTTP/JSON + Bearer token──►  Express API  ──Mongoose──►  MongoDB
```

```
DevTrack/
├── client/src/
│   ├── components/   Navbar, Sidebar, ProtectedRoute, TaskForm, TaskCard
│   ├── context/      AuthContext (login, register, logout, session)
│   ├── pages/        Dashboard, Tasks, Login, Register
│   └── services/     api.js (Axios instance with token interceptor)
└── server/
    ├── config/       db.js
    ├── controllers/  authController, taskController
    ├── middleware/   authMiddleware (protect: verifies the JWT)
    ├── models/       User, Task
    ├── routes/       authRoutes, taskRoutes
    ├── tests/        api.test.js
    └── server.js
```

**How it works:** after login the server returns a JWT. Axios sends it with every request, the `protect` middleware verifies it, and every task query is filtered by the logged-in user's id. Another user's task returns 404. A 401 response logs the user out and redirects to the login page.

**API endpoints** (base URL `http://localhost:5000/api`)

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/register` | No | Create an account |
| POST | `/auth/login` | No | Sign in |
| GET | `/auth/me` | Yes | Current user |
| GET, POST | `/tasks` | Yes | List or create tasks |
| GET, PUT, DELETE | `/tasks/:id` | Yes | Read, update or delete one task |

---

## Setup and installation

Requirements: Node.js 20+, MongoDB running locally, Git.

```bash
git clone https://github.com/nikhilkhot1014/DevTrack.git
cd DevTrack

cd server
npm install
cd ../client
npm install
```

Create `server/.env` from `server/.env.example`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devtrack
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
```

Generate a secret with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

---

## Running the application

Use two terminals.

```bash
# Terminal 1: backend (wait for "MongoDB connected successfully")
cd server
npm run dev

# Terminal 2: frontend
cd client
npm run dev
```

Open http://localhost:5173, register an account and add tasks.

---

## Testing

**Automated API tests:**

```bash
cd server
npm test
```

They run against a separate `devtrack_test` database and cover registration, login, route protection, task CRUD, validation and user isolation (a second user cannot read, edit or delete the first user's tasks).

**Result:** TODO: add your real result, for example "N tests, N passing".

**Manual testing in the browser:** route protection, registration and login errors, create, edit and delete tasks, search and filters, session after refresh, logout, and signing in as a second user to confirm tasks are private. In MongoDB Compass I confirmed passwords are stored as bcrypt hashes.

**Bugs found and fixed:**

| Problem | Cause | Fix |
|---|---|---|
| `Cannot POST /api/auth/register` and server crash on start | The `User` model file was empty and misnamed (`Users.js`) | Recreated it as `models/User.js` |
| Server would not start | `JWT_SECRET` missing from `.env` | Added it, plus a startup check with a clear message |
| Any visitor could read and change every task | Task routes had no authentication or owner | Added `protect` middleware, a `user` field on `Task` and user-scoped queries |
| A client could change a task's owner through `PUT` | `req.body` went straight to the update | Added a whitelist of editable fields |
| Frontend broke after API responses were wrapped as `{ success, message, data }` | Axios auth functions expected a flat object | Updated them to read `response.data.data` |

TODO: add any other bug you found and fixed yourself.

---

## Known limitations

- The JWT is stored in `localStorage`; an httpOnly cookie would be safer.
- No refresh tokens, password reset or email verification.
- No rate limiting on login, and CORS allows all origins (fine for local development).
- Search and filters run in the browser, so very large task lists would need server-side pagination.
- The tests need a local MongoDB instance.

---

## Screenshots

| Screen | Link |
|---|---|
| Register and login pages | [View](https://drive.google.com/file/d/1cUK4nD637uTQy6dLlbYDTiFClGx1MKfm/view?usp=drive_link) |
| Dashboard | [View](https://drive.google.com/file/d/1NJvWQJKLm7noqq69IGAJCyy0BltOsM4o/view?usp=sharing) |
| My Tasks with filters | [View](https://drive.google.com/file/d/1aOdYZezF_Ss9eUl-axhTQUCrjwgkJEhV/view?usp=sharing) |
| Create / edit task form | [View](https://drive.google.com/file/d/1rUgIOPJzSMuVvTERfyY_04EfdFtBoDBY/view?usp=sharing) |

**Demo video:** TODO: add a link, or delete this line.

---

## AI development experience (Code0)

Tool used: the **Code0** VS Code extension.

TODO: write 3 to 5 tasks where you really used Code0, using this format. Only include what Code0 actually answered.

**Task 1: TODO (for example "Security review of the authentication code")**
- **What I asked Code0:** TODO
- **How it helped:** TODO
- **What I independently verified:** TODO
- **Final outcome:** TODO (what I kept, changed or rejected)

**Task 2: TODO**
- **What I asked Code0:** TODO
- **How it helped:** TODO
- **What I independently verified:** TODO
- **Final outcome:** TODO

**Task 3: TODO**
- **What I asked Code0:** TODO
- **How it helped:** TODO
- **What I independently verified:** TODO
- **Final outcome:** TODO
