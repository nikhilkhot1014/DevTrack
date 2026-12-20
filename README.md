# DevTrack: Developer Task Management System

DevTrack is a full-stack MERN application that helps developers keep track of their work. Users create an account, sign in and manage a private list of tasks with a status, priority and due date. A dashboard shows task counts and the latest tasks.

Built for the Frigga Cloud Labs Software Developer Intern technical assessment.

**Problem it solves:** developers juggle bug fixes, features and deadlines that end up scattered across notes and chats. DevTrack gives each developer one personal place to record, prioritise and track tasks.

## Features

- Register and log in (bcrypt-hashed passwords, JWT sessions that survive a page refresh)
- Protected routes on the frontend and the backend
- Each user sees and edits only their own tasks
- Create, edit and delete tasks (title, description, status, priority, due date)
- Search by title or description, and filter by status and priority
- Dashboard with Total, Completed, Pending and In Progress counts and the five most recent tasks
- Server-side validation and clear error messages, plus loading, empty and error states in the UI

**User workflow:** register or log in, review the dashboard, manage tasks on the My Tasks page, then log out. Another user on the same machine sees none of these tasks.

## Technologies used

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| Testing | Node test runner, Supertest |
| Tools | VS Code, Git, MongoDB Compass, Code0 extension |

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
│   └── services/     api.js (Axios instance, token interceptor)
└── server/
    ├── config/       db.js
    ├── controllers/  authController, taskController
    ├── middleware/   authMiddleware (protect: verifies the JWT)
    ├── models/       User, Task
    ├── routes/       authRoutes, taskRoutes
    ├── tests/        api.test.js
    └── server.js
```

**Request flow:** the user signs in and receives a JWT. Axios adds it to every request, the `protect` middleware verifies it and sets `req.user`, and every task query is filtered by `user: req.user._id`, so one user can never reach another user's tasks (the API answers 404). A 401 response clears the session and redirects to the login page.

**API endpoints** (base URL `http://localhost:5000/api`)

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/register` | No | Create an account |
| POST | `/auth/login` | No | Sign in |
| GET | `/auth/me` | Yes | Current user |
| GET, POST | `/tasks` | Yes | List or create tasks |
| GET, PUT, DELETE | `/tasks/:id` | Yes | Read, update or delete one task |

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

Open http://localhost:5173, register an account and start adding tasks.

## Testing

```bash
cd server
npm test
```

The API tests run against a separate `devtrack_test` database (wiped before and after) and cover registration, login, route protection, task CRUD, validation and user isolation (a second user cannot read, edit or delete the first user's tasks).

TODO: add your real result here, for example "19 tests, 19 passing", after running `npm test`.

I also tested the workflow manually in the browser: register, create, edit and delete a task, search and filters, logout, and signing in as a second user to confirm tasks are private. I checked in MongoDB Compass that passwords are stored as bcrypt hashes.

**Bugs found and fixed:** an empty and misnamed `User` model file that stopped the auth routes loading; a missing `JWT_SECRET` that stopped the server starting; task routes that were not protected; and an update endpoint that could change a task's owner (fixed with a whitelist of editable fields).

TODO: add any other bugs you found and fixed.

## Known limitations

- The JWT is kept in `localStorage`; an httpOnly cookie would be safer.
- No refresh tokens, password reset or email verification.
- No rate limiting on login, and CORS allows all origins (fine for local development).
- Search and filtering happen in the browser, so very large task lists would need server-side pagination.
- The tests need a local MongoDB instance.

## Screenshots

TODO: add your screenshots to a `screenshots/` folder and keep these lines (or add a demo video link).

![Login](screenshots/login.png)
![Dashboard](screenshots/dashboard.png)
![My Tasks](screenshots/tasks.png)
![Tests passing](screenshots/tests.png)

## AI development experience (Code0)

Tool used: the Code0 VS Code extension. TODO: describe only the tasks you actually did in Code0. Copy the block below for each of your 3 to 5 tasks.

**Task 1: TODO title (for example "Security review of the authentication code")**
- **What I asked Code0:** TODO
- **How it helped:** TODO
- **What I independently verified:** TODO (for example "ran the tests", "checked the password hash in MongoDB", "read every changed file")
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

TODO: if Code0 was blocked by "Credit balance is too low", say so here, state that you contacted Frigga Cloud Labs, and describe only the work Code0 actually completed.

TODO: I also used a general-purpose AI assistant outside Code0 for planning, drafting and reviewing some code, and for diagnosing setup errors. Edit this line to match what you actually used. All generated code was read, run and tested before I kept it, and I can explain how each part works.
