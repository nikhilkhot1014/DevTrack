# DevTrack: Developer Task Management

DevTrack helps developers keep track of their work. Users register, log in and manage a private list of tasks with status, priority and due dates. Built with the MERN stack for the Frigga Cloud Labs assessment.

## Features
- Register and log in (bcrypt-hashed passwords, JWT sessions)
- Protected routes on the frontend and backend
- Each user sees and edits only their own tasks
- Create, edit and delete tasks (title, description, status, priority, due date)
- Search plus status and priority filters
- Dashboard with task counts and recent tasks
- Validation and error handling on client and server

## Tech stack
React 19, Vite, React Router, Axios · Node.js, Express 5, Mongoose · MongoDB · JWT, bcryptjs · Node test runner + Supertest

## Architecture
```
DevTrack/
├── client/src/    components/ context/ pages/ services/
└── server/        config/ controllers/ middleware/ models/ routes/ tests/ server.js
```
The React app calls the REST API through an Axios instance that adds the JWT to each request. Express routes pass through the `protect` middleware, controllers query Mongoose models, and every task query is scoped to the logged-in user.

## Setup
Requirements: Node.js 20+, MongoDB running locally.

```bash
git clone <your-repo-url>
cd DevTrack
cd server && npm install
cd ../client && npm install
```

Create `server/.env` (see `server/.env.example`):
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devtrack
JWT_SECRET=<long random string>
JWT_EXPIRES_IN=7d
```

## Run
```bash
# terminal 1
cd server && npm run dev
# terminal 2
cd client && npm run dev
```
Open http://localhost:5173

## API
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Log in |
| GET | /api/auth/me | Current user |
| GET/POST | /api/tasks | List / create tasks |
| GET/PUT/DELETE | /api/tasks/:id | Read / update / delete a task |

## Testing
```bash
cd server && npm test
```
[N] API tests cover registration, login, route protection, task CRUD, validation and user isolation. [Describe the manual browser checks you did.] 

## Known limitations
- JWT stored in localStorage; no refresh tokens or password reset
- No rate limiting on login; CORS is open for local development
- [Add anything else you found]

## Screenshots
[add images from /screenshots]

## AI development experience (Code0)
[List 3 to 5 real tasks. For each: what you asked Code0, how it helped, what you verified yourself, the result. If Code0 was unavailable, state that and what you did instead.]