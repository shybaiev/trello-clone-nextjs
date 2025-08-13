# Trello Clone (Next.js + TypeScript)

A simplified Trello-style Kanban board built with **Next.js**, **TypeScript**, **Zustand** (with localStorage persistence), **Tailwind CSS**, and **@hello-pangea/dnd** for drag and drop.

## Features
- Drag & drop cards between columns
- Create and remove cards
- State persists to `localStorage`
- Minimal, responsive UI (Tailwind)

## Tech Stack
- Next.js 14 + React 18 + TypeScript
- Zustand for state management (+ persist middleware)
- @hello-pangea/dnd for DnD
- Tailwind CSS for styling

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Deploy
- One-click deploy on Vercel. Ensure `NODE_VERSION` on Vercel supports Next 14.
- No environment variables required.

## Notes
- This is a portfolio-friendly demo with no backend or authentication.
- All data is stored in the browser via `localStorage`.
