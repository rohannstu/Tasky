# TaskBoard

A full-stack task management dashboard. Create, edit, filter, and track tasks with status and priority — with secure user authentication and a clean, card-based UI.


## Features

- User registration and login with JWT authentication
- View tasks in a card layout personalized per user
- Create, edit, and delete tasks
- Update task status (pending, in progress, completed)
- Filter by status and priority
- Search tasks by title
- Password hashing with bcrypt

## Tech Stack

- [React](https://react.dev/) 19 — Frontend UI
- [Vite](https://vite.dev/) 7 — Build tooling
- [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/) — REST API backend
- [JWT](https://jwt.io/) + [bcrypt](https://github.com/kelektiv/node.bcrypt.js) — Authentication & password security
- PostgreSQL schema designed in `docs/schema.sql`

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+

### Install and run locally

```bash
npm install
npm run dev:all
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:3001](http://localhost:3001)

### Run backend only

```bash
npm run server
```

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/     # UI components (TaskBoard, TaskCard, TaskForm, Auth, etc.)
├── context/        # React Context for auth state
├── hooks/          # Custom hooks (useAuth)
├── services/       # API client (fetch, auth, task CRUD)
├── App.jsx         # App entry
└── main.jsx        # React root

backend/
├── routes/         # API routes (auth, tasks)
├── middleware/     # JWT auth middleware
├── utils/          # bcrypt password hashing, JWT signing
├── data/           # File-based data store (users, tasks)
└── server.cjs      # Express server entry

docs/
└── schema.sql      # PostgreSQL schema design
```

## Data Storage

The app uses a file-based store (`backend/data/tasks.json`, `backend/data/users.json`) for simplicity. Passwords are hashed with bcrypt before storage. The schema in `docs/schema.sql` shows the intended PostgreSQL design for production deployment.

```

## Scripts

| Command         | Description                      |
| --------------- | -------------------------------- |
| `npm run dev`   | Start frontend dev server        |
| `npm run server`| Start backend API server         |
| `npm run dev:all` | Start both frontend and backend |
| `npm run build` | Build for production             |
| `npm run preview` | Preview production build       |
| `npm run lint`  | Run ESLint                       |
