# DevTrack – Developer Task Management System

DevTrack is a full-stack MERN application that helps developers manage their daily tasks in one place. Users can create an account, log in and manage their own private tasks.

Each task can have a title, description, status, priority and due date. The dashboard also displays task statistics and recently added tasks.

**Built as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.**

**Author:** Nikhil Khot  
**GitHub Repository:** [https://github.com/nikhilkhot1014/DevTrack](https://github.com/nikhilkhot1014/DevTrack)

---

## 1. Features

- **User Registration and Login:** Create an account and securely log in.
- **Private Tasks:** Each user can access only their own tasks.
- **Task Management:** Create, view, edit and delete tasks.
- **Task Status:** Track tasks as Pending, In Progress or Completed.
- **Task Priority:** Set the priority of each task.
- **Due Dates:** Add deadlines to tasks.
- **Search and Filters:** Find tasks and filter them by status or priority.
- **Dashboard:** View total, completed, pending and in-progress tasks.
- **Session Management:** Stay logged in even after refreshing the page.
- **Error Handling:** Display clear messages when something goes wrong.

### How a user works with DevTrack

1. Register or log in.
2. Open the dashboard to check task statistics.
3. Go to My Tasks to manage tasks.
4. Create, update or delete tasks.
5. Log out when finished.

Every user has a separate task list. Other users cannot access their tasks.

---

## 2. Technologies Used

| Part | Technology |
|---|---|
| Frontend | React 19, Vite |
| Routing | React Router |
| API Requests | Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Testing | Node.js Test Runner, Supertest |
| Development Tools | VS Code, Git, MongoDB Compass, Code0 |

---

## 3. Project Structure

```text
DevTrack/
│
├── client/
│   └── src/
│       ├── components/
│       │   ├── Navbar
│       │   ├── Sidebar
│       │   ├── ProtectedRoute
│       │   ├── TaskForm
│       │   └── TaskCard
│       │
│       ├── context/
│       │   └── AuthContext
│       │
│       ├── pages/
│       │   ├── Dashboard
│       │   ├── Tasks
│       │   ├── Login
│       │   └── Register
│       │
│       └── services/
│           └── api.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── tests/
│   │   └── api.test.js
│   │
│   └── server.js
│
└── evidence/
    └── Task-related screenshots
```

---

## 4. Application Architecture

The application has three main parts:

```text
React Frontend
      |
      | HTTP Requests (Axios)
      | JWT Authentication Token
      |
Express Backend
      |
      | Mongoose
      |
MongoDB Database
```

### How authentication works

1. A user registers or logs in.
2. The backend checks the login details.
3. Passwords are stored as bcrypt hashes.
4. After successful login, the server generates a JWT.
5. The frontend stores the token in localStorage.
6. Axios sends the token with protected API requests.
7. The backend checks the token before allowing access.

If the token is invalid, the user is logged out and redirected to the login page.

### How user privacy works

Each task is linked to the user who created it.

The backend checks the logged-in user's ID before displaying, updating or deleting a task. This prevents one user from accessing another user's tasks.

---

## 5. API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in |
| GET | `/auth/me` | Get logged-in user details |
| GET | `/tasks` | Get all personal tasks |
| POST | `/tasks` | Create a task |
| GET | `/tasks/:id` | Get a particular task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

All task endpoints require authentication.

---

## 6. Installation and Setup

### Requirements

- Node.js 20 or above
- MongoDB
- Git
- VS Code (recommended)

### Step 1: Clone the repository

```bash
git clone https://github.com/nikhilkhot1014/DevTrack.git
cd DevTrack
```

### Step 2: Install backend dependencies

```bash
cd server
npm install
```

### Step 3: Install frontend dependencies

```bash
cd ../client
npm install
```

### Step 4: Configure environment variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devtrack
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 7. Running the Application

Make sure MongoDB is running before starting the backend.

Open two terminals.

**Terminal 1 – Backend**

```bash
cd server
npm run dev
```

Wait for the MongoDB connection success message.

**Terminal 2 – Frontend**

```bash
cd client
npm run dev
```

Open the application in your browser:

[http://localhost:5173](http://localhost:5173)

Register an account and start managing your tasks.

---

## 8. Testing

DevTrack includes automated API tests using Node.js Test Runner and Supertest.

Run the tests with:

```bash
cd server
npm test
```

The tests use a separate `devtrack_test` database.

The following areas are covered:

- User registration and login.
- Authentication and protected routes.
- Creating, updating and deleting tasks.
- Input validation.
- Access restrictions between different users.

### Manual Testing

I also tested the application manually in the browser:

- Registration and login.
- Creating, editing and deleting tasks.
- Searching and filtering tasks.
- Refreshing the page while logged in.
- Logging out.
- Checking task privacy using two different accounts.

I also checked the database in MongoDB Compass to confirm that passwords were stored as bcrypt hashes.

---

## 9. Bugs Found and Fixed

While developing the application, I faced a few issues and fixed them during testing.

| Problem | Solution |
|---|---|
| Registration API was not working because the User model was missing. | Created the correct `User.js` model file. |
| Backend failed to start because JWT_SECRET was missing. | Added the required environment variable and a startup check. |
| Users could access other users' tasks. | Added authentication and user-based task filtering. |
| Users could change task ownership through an update request. | Allowed updates only to approved task fields. |
| Frontend authentication stopped working after changing API response formats. | Updated the frontend to read the correct response data. |

---

## 10. Current Limitations

There are a few areas that can be improved in future versions:

- JWT tokens are stored in localStorage. Using httpOnly cookies would provide better protection.
- The frontend does not check token expiry automatically.
- Password reset and email verification are not available.
- Login rate limiting has not been implemented.
- Search and filters currently run in the browser.
- Automated tests require a running MongoDB instance.

---

## 11. Application Screenshots

The following screenshots show the main pages of DevTrack.

| Page | Screenshot |
|---|---|
| Registration and Login | [View Screenshot](https://drive.google.com/file/d/1cUK4nD637uTQy6dLlbYDTiFClGx1MKfm/view?usp=drive_link) |
| Dashboard | [View Screenshot](https://drive.google.com/file/d/1NJvWQJKLm7noqq69IGAJCyy0BltOsM4o/view?usp=sharing) |
| My Tasks and Filters | [View Screenshot](https://drive.google.com/file/d/1aOdYZezF_Ss9eUl-axhTQUCrjwgkJEhV/view?usp=sharing) |
| Create and Edit Task | [View Screenshot](https://drive.google.com/file/d/1rUgIOPJzSMuVvTERfyY_04EfdFtBoDBY/view?usp=sharing) |

### Additional Evidence

The repository also contains an **`evidence/`** folder with screenshots documenting the development and assessment tasks. These screenshots provide additional proof of the work completed during the project.

---

## 12. AI Assistance and Code0 Experience

During development, I used the Code0 extension in VS Code to understand and review parts of my project.

Initially, the Claude provider showed a credit balance error, so I switched to OpenRouter's free tier.

I used Code0 to explore three areas of my application.

### Task 1: Understanding Authentication

**Question:** How does authentication work in the application?

Code0 helped me understand how registration, login, password hashing, JWT generation and protected routes work.

I checked its explanation against my actual code files and tested registration, login, page refresh and logout in the browser.

### Task 2: Protecting User Tasks

**Question:** How does the application prevent one user from accessing another user's tasks?

Code0 explained how authentication middleware and user-based database queries protect task information.

I checked the task controller, routes and database model. I also tested the application using two different accounts.

### Task 3: Finding and Understanding Bugs

**Question:** What bugs did you face, and how did you debug them?

Code0 explained that it could review the existing code but could not know my actual debugging history.

It suggested some areas that could be improved. I checked those suggestions against my implementation and identified the real issues through my own development and testing.

**My experience:** Code0 helped me understand the existing code, review implementation details and identify areas for improvement. I verified the suggestions and tested the final code before keeping the changes.

## 13. Conclusion

Building DevTrack helped me gain practical experience with the MERN stack, REST APIs, database operations, authentication and frontend-backend integration.

I also learned how to debug application issues, protect user data and test different features.

This project gave me an opportunity to apply my development knowledge and understand how a full-stack application works from start to finish.
