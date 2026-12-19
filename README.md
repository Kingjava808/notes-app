# Notes App

A React notes dashboard that demonstrates component composition, controlled forms, React Router pages, shared Context state, custom hooks, local persistence, and JSON Server integration.

## Features

- Create notes with title, body, pinned status, and category.
- Read notes from a JSON Server API.
- Edit existing notes through `/note/:id/edit`.
- Delete individual notes.
- Pin and unpin notes.
- Search notes by title or body through the server.
- View all notes, pinned notes, and individual note details.
- Display loading, error, and Saving feedback.
- Preserve notes with localStorage and JSON Server.
- Use a responsive, card-based Tailwind CSS layout.

## Technologies Used

- React
- Vite
- React Router
- Tailwind CSS
- Axios
- JSON Server
- React Context API
- Custom React hooks

## Getting Started

Install the project dependencies:

```bash
npm install
```

Run the React app and JSON Server in two separate terminals.

### Terminal 1: Start JSON Server

```bash
npm run server
```

JSON Server runs on port `3001` and stores notes in `db.json`.

### Terminal 2: Start the React app

```bash
npm run dev
```

Vite starts the React development app on its development port, typically `http://localhost:5173`.

## Project Screenshot

![Notes App Screenshot](screenshots/notes-app-demo.png)
