# TaskBoard

A task management dashboard built with React and Vite. Create, edit, filter, and track tasks with status and priority — all in a clean card-based UI.

**Live demo:** [https://taskboard-gray-beta.vercel.app](https://taskboard-gray-beta.vercel.app)

## Features

- View tasks in a card layout
- Create, edit, and delete tasks
- Update task status (pending, in progress, completed)
- Filter by status and priority
- Search tasks by title
- Sample tasks on first load

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 7
- Mock REST API backed by `localStorage` (no backend required)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+

### Install and run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/     # UI components (TaskBoard, TaskCard, TaskForm, etc.)
├── services/       # Mock API (fetch, create, update, delete tasks)
├── App.jsx         # App entry
└── main.jsx        # React root
```

## Data Storage

Tasks are stored in the browser's `localStorage` under the key `taskboard_tasks`. The mock API in `src/services/api.js` simulates network delays and REST-style endpoints, so the app works offline without a server.

## Deployment

This project is deployed on [Vercel](https://vercel.com). To redeploy:

```bash
npx vercel deploy --prod --yes --scope rohan-sinha
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`  | Run ESLint               |
