# DevTrack

A lightweight MERN stack task and issue management application for developers and small teams to organize projects, track task priorities, and monitor progress.

## Features
- User registration and login with JWT authentication (`bcryptjs` + `jsonwebtoken`)
- Protected project and task APIs scoped to the authenticated user
- Create and delete projects (deleting a project also removes its tasks)
- Create, filter (by status), search (by title), update status, and delete tasks
- Live dashboard summary counts (Total, Todo, In Progress, Completed)

## Tech Stack
- **Frontend:** React, Vite, Axios, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Authentication:** JWT & bcryptjs
- **AI Tooling:** Code0 (CodeZero) VS Code Extension

## Architecture
```text
DevTracker/
├── frontend/              # React + Vite client
│   └── src/
│       ├── context/       # AuthContext (login, register, logout state)
│       ├── pages/         # Login, Register, Dashboard
│       ├── services/      # Axios instance with JWT interceptor
│       ├── App.jsx
│       └── index.css
├── backend/               # Express + Mongoose API
│   ├── config/            # MongoDB connection (db.js)
│   ├── controllers/       # auth, project, and task controllers
│   ├── middleware/        # JWT auth middleware
│   ├── models/            # User, Project, Task schemas
│   ├── routes/            # Express routers
│   └── server.js
└── screenshots/

```

## Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/mohammed1819/DevTrack.git
cd DevTracker

```

### 2. Backend setup

```bash
cd backend
npm install

```

Create a `.env` file in `backend/`:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret

```

### 3. Frontend setup

```bash
cd ../frontend
npm install

```

## Running the Application

Start the backend (from `backend/`):

```bash
npm run dev

```

Start the frontend (from `frontend/`):

```bash
npm run dev

```

Open `http://localhost:5173` in your browser. The backend runs on `http://localhost:5000` (health check at `GET /api/health`).

## Screenshots

### Login
![Login Page](./screenshots/login.png)

### Register
![Register Page](./screenshots/register.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

## Known Limitations

* Task assignment is currently scoped to the logged-in project owner rather than multi-user team invites.
* Editing existing task titles/descriptions inline and pagination are not yet implemented.

## AI Development Experience (Code0 VS Code Extension)

I used the **Code0 (CodeZero)** VS Code extension with the approval mode set to *Asks first* so I could review and verify every change before accepting it. Code0 accelerated boilerplate setup while I handled architectural decisions, environment configuration, `.gitignore` cleanup, and end-to-end testing.

### Specific Tasks Where Code0 Was Used

1. **Express Server Initialization (`backend/server.js`)**
* *How it helped:* Scaffolded the minimal Express app with `dotenv`, JSON parsing, and `/api/health`.
* *Verified:* Ran `npm run dev` and confirmed `GET /api/health` returned `{ status: "OK", message: "Server is healthy" }`.


2. **MongoDB Atlas Integration (`backend/config/db.js`)**
* *How it helped:* Created the Mongoose connection helper and wired `connectDB()` so the server starts only after connecting.
* *Verified:* Removed unnecessary deprecated Mongoose options, configured IP access in Atlas, and confirmed the connected host logged before `Server running on port 5000`.


3. **Authentication Model, Controller & Routes (`User.js`, `authController.js`, `authRoutes.js`)**
* *How it helped:* Generated the `User` schema, bcrypt password hashing, JWT login flow, and `/api/auth` routes.
* *Verified:* Checked that passwords are never returned in API responses and confirmed tokens expire properly with `JWT_SECRET`.


4. **JWT Auth Middleware (`backend/middleware/authMiddleware.js`)**
* *How it helped:* Implemented `Bearer` token extraction, verification, and `req.user` attachment.
* *Verified:* Confirmed missing or malformed `Authorization` headers return `401`.


5. **Project & Task Schemas (`Project.js`, `Task.js`)**
* *How it helped:* Built Mongoose schemas with `ObjectId` references (`User` and `Project`), status/priority enums, and timestamps.
* *Verified:* Reviewed enum values (`Todo`, `In Progress`, `Completed` and `Low`, `Medium`, `High`) to match frontend filters and API validation.
