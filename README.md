# Notes App

A clean React application built to demonstrate components, props, rendering lists, Week 6 interactivity, Week 7 data and pages, and Week 8 React Forms. It displays a small collection of sample notes in a responsive dashboard layout.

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
- Uses controlled form fields for note title, body, pinned status, and category.
- Keeps all form values in one state object and updates them with one `handleChange` function.
- Validates required titles and bodies and requires titles to contain at least 3 characters.
- Displays validation errors directly below the corresponding fields.
- Adds notes through the form and resets all fields after successful submission.
- Uses a reusable `Field` component for the title and body fields.
- Edits existing notes through `/note/:id/edit`.
- Loads existing note data into the edit form.
- Updates existing notes without creating duplicates.
- Keeps note changes in localStorage so edits and additions persist after refreshing.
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
