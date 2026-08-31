# Reat

A minimal, modern **React + TypeScript + Vite** starter app.

## Tech stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for dev server and builds
- [Oxlint](https://oxc.rs/) for linting

## Prerequisites

- Node.js 22+
- npm 10+ (this repo uses npm with a committed `package-lock.json`)

## Getting started

Install dependencies:

```bash
npm install
```

Start the dev server (defaults to http://localhost:5173):

```bash
npm run dev
```

## Available scripts

| Script            | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR           |
| `npm run build`   | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Preview the production build locally          |
| `npm run lint`    | Lint the project with Oxlint                  |

## Project structure

```
.
├── index.html          # App entry HTML
├── src/
│   ├── main.tsx        # React root
│   ├── App.tsx         # Demo UI (counter + task list)
│   ├── App.css         # Component styles
│   └── index.css       # Global styles
├── public/             # Static assets
└── vite.config.ts      # Vite configuration
```

## Cloud Agent environment

This repo is configured for Cursor Cloud Agents via [`.cursor/environment.json`](.cursor/environment.json):

- `install` runs `npm ci` to install dependencies from the lockfile.
- A `dev` terminal runs `npm run dev` so the app is available while an agent works.
