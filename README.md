# React Notes App

Notes app to create, edit and delete short notes, saved in the browser.

## Project Overview

**React Notes App** is a single-screen notebook. Users open a note editor, write up to 200 characters, save, then edit or delete any note later; notes survive page reloads.

This project was designed and developed end-to-end, including the component structure, the create/edit state logic and the `localStorage` persistence.

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS v4
- UUID
- React Icons

### Hosting
- Vercel

## How It Works

1. "Add New Note" opens the editor; saving adds a note with a UUID.
2. Editing swaps a note for the editor in place and saves the new text to the same id.
3. Notes are written to `localStorage` on every change and loaded on start.

## Platform Features

### Notes
- Create notes (max 200 characters)
- Edit in place
- Delete
- Saved in `localStorage`

### Interface
- Toggle button to open / close the editor
- Note cards with edit and delete actions
- Poppins font bundled locally

## Main Pages

### App
- `/` — Notes board

## Quick Start

Requires **Node.js 20+**.

```powershell
npm install
npm run dev              # http://localhost:5173
```

## Author

**Nijat Allahverdiyev** — Full Stack Developer
