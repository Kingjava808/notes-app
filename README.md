# Notes App

A clean React application built to demonstrate components, props, rendering lists, Week 6 interactivity, and Week 7 data and pages. It displays a small collection of sample notes in a responsive dashboard layout.

## Features

- Fetches starter notes from `public/notes.json`.
- Displays loading and error states while notes are fetched.
- Saves notes to localStorage and restores them when the app starts.
- Provides an All Notes page at `/`.
- Provides a Pinned Notes page at `/pinned`.
- Provides an Individual Note Details page at `/note/:id`.
- Uses React Router `NavLink` navigation with active-page styling.
- Displays a Not Found page for unknown routes.
- Shows full note details with Back to notes navigation.
- Displays "Note not found" for invalid note IDs.
- Adds new notes with default content.
- Deletes individual notes.
- Pins and unpins notes.
- Clears all notes at once.
- Updates the total note count dynamically in the header.
- Shows a "No notes yet" empty state when no notes are available.
- Provides a responsive, card-based layout for mobile and desktop screens.

## Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS v4
- React Router DOM

## Getting Started

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Project Screenshot

![Notes App Screenshot](screenshots/notes-app-demo.png)
