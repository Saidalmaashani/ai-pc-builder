# Repository Guidelines

## Project Structure & Module Organization
This project is a hybrid React and Node.js application. The frontend is built with **Vite** and **React**, while the backend is handled by an **Express** server (`server.ts`) using **tsx** for execution.

- **`src/data/`**: Static data and configurations.
- **`src/lib/`**: Common utility functions and shared logic.
- **`src/services/`**: Core logic for interacting with external APIs, specifically the **Gemini AI service**.
- **`src/types.ts`**: Centralized TypeScript interface and type definitions.
- **`src/App.tsx`**: Main entry point for the React application logic.

## Build, Test, and Development Commands
Use the following commands from the project root:

- **Start Development Server**: `npm run dev` (Runs `server.ts` using `tsx`)
- **Production Build**: `npm run build` (Generates optimized assets via `vite build`)
- **Preview Build**: `npm run preview` (Serves the local build)
- **Lint/Type-Check**: `npm run lint` (Runs `tsc --noEmit` to verify types)
- **Clean Artifacts**: `npm run clean` (Removes the `dist` directory)

## Coding Style & Naming Conventions
- **TypeScript**: Enforced via `tsconfig.json` with an `ES2022` target.
- **Path Aliases**: Use `@/` to reference the project root (e.g., `import { ... } from '@/src/types'`).
- **Styling**: **Tailwind CSS** is integrated via `@tailwindcss/vite`.
- **JSX**: Uses the modern `react-jsx` transform.
- **Agent Safety**: The `vite.config.ts` includes a specific configuration for `hmr` which is conditionally disabled via `DISABLE_HMR` to prevent flickering during automated edits.

## Configuration & Environment
- **API Keys**: Requires `GEMINI_API_KEY` to be set in `.env.local` or as an environment variable.
- **Module System**: The project uses **ES Modules** (`"type": "module"` in `package.json`).
