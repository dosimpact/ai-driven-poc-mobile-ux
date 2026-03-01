# Repository Guidelines

## Project Structure & Module Organization
This repository currently has one runnable app in `react-mobile/` (React + TypeScript + Vite).
- `react-mobile/src/`: application source (`main.tsx`, `App.tsx`, styles, assets)
- `react-mobile/public/`: static files served as-is
- `react-mobile/dist/`: production build output (generated)
- `references/superpowers/`: reference docs, skills, and test scripts for agent workflows
- `.agents/plans/`: planning artifacts and notes

Keep feature code under `react-mobile/src/` and colocate assets with the feature when practical.

## Build, Test, and Development Commands
Run commands from `react-mobile/`:
- `pnpm install`: install dependencies
- `pnpm dev`: start Vite dev server with HMR
- `pnpm build`: type-check (`tsc -b`) and build production bundle
- `pnpm lint`: run ESLint for `ts`/`tsx`
- `pnpm preview`: serve the built app locally

Example:
```bash
cd react-mobile
pnpm lint && pnpm build
```

## Coding Style & Naming Conventions
- Language: TypeScript + React function components.
- Styling: Use Tailwind CSS as the default for all UI implementation. Use custom CSS only when Tailwind alone is insufficient.
- Data visualization rule: Use shadcn-style chart implementation (`recharts` + shared chart/ui patterns) for all charts/graphs. Do not introduce custom SVG chart rendering unless explicitly approved.
- Indentation: 2 spaces; keep semicolon-free style consistent with existing files.
- Components: `PascalCase` file and symbol names (e.g., `UserCard.tsx`).
- Variables/functions: `camelCase`; constants: `UPPER_SNAKE_CASE` only when truly constant.
- Use ESLint as the source of truth (`react-mobile/eslint.config.js`). Fix lint errors before opening a PR.

## Testing Guidelines
A dedicated unit test runner is not configured yet in `react-mobile`.
Until one is added, treat this as the minimum validation gate:
- `pnpm lint`
- `pnpm build`

When adding tests, prefer Vitest + React Testing Library, place test files next to source as `*.test.ts` / `*.test.tsx`, and prioritize critical UI behavior and state transitions.

## Commit & Pull Request Guidelines
Git history is not available in this workspace snapshot, so use this convention going forward:
- Commit format: `type(scope): short imperative summary` (e.g., `feat(auth): add session timeout banner`)
- Keep commits focused and atomic.
- PRs should include: purpose, key changes, validation steps run, and screenshots for UI changes.
- Link related issues/tasks and note any follow-up work explicitly.

## Security & Configuration Tips
- Do not commit secrets or `.env` files.
- Review dependency changes in `pnpm-lock.yaml` carefully.
- Keep `dist/` generated artifacts out of manual edits.

## Agent Workflow (Todo/Done)
- Default implementation target is `react-mobile/` unless you explicitly say otherwise.
- You (the user) define implementation .agents/plans in `.agents/plans/todo`.
- The agent executes items from `.agents/plans/todo` in order, unless you reprioritize.
- When an item is completed, move it to `.agents/plans/done` (or add an equivalent completion entry there).
- Keep both files current as part of normal task execution so progress is visible across sessions.
