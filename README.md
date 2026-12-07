# React Todo Application

A clean, responsive, and interactive Todo application built with **React** and **Tailwind CSS**. Designed with modern state management practices, custom confirmation modals, and robust input validation.

## Features

- **Add Tasks:** Easily add new tasks with automatic whitespace trimming and case-insensitive duplicate prevention.
- **Edit Tasks:** Update existing tasks seamlessly through a dedicated edit modal without losing task metadata or triggering false duplicate warnings.
- **Complete / Toggle Tasks:** Mark tasks as completed with instant visual feedback (strikethrough styling).
- **Delete Confirmation Modal:** Custom Tailwind-styled confirmation modal to prevent accidental task deletions.
- **Persistent Storage:** Automatically saves and syncs your task list with `localStorage`.
- **Responsive Design:** Styled with Tailwind CSS for a smooth experience across mobile and desktop screens.

## Tech Stack

- **Frontend:** React (Hooks: `useState`, `useEffect`)
- **Styling:** Tailwind CSS
- **Storage:** Browser `localStorage`

## Key Implementation Highlights

- **Immutable State Updates:** Strictly follows to React's immutability rules using `.filter()`,`.map()`, `.toSpliced()`, and the spread operator (`...`) to ensure reliable UI re-renders without mutating state directly.
- **Smart Validation Logic:** Separates add and edit validation flows, utilizing index-based self-collision checks so users can update tasks without colliding with their own previous titles.

## Usage

1. **Adding a Todo:** Type your task into the input field and press Enter or click the Add button. Empty inputs and exact duplicates are automatically blocked.
2. **Completing a Todo:** Click the complete/check action on any task to toggle its status.
3. **Editing a Todo:** Click the edit icon to open the edit modal, modify the text, and save your changes.
4. **Deleting a Todo:** Click the delete icon and confirm your choice in the popup modal to permanently remove the task.
