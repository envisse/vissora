# React and Next.js
- Follow the existing App Router or Pages Router architecture.
- Do not add "use client" unless required.
- Prefer existing hooks and components.

# UI Development
- Reuse existing UI components.
- Design responsive, but develop for mobile first.
- Prioritize using tailwind.
- Use heroicons only for icons

# CSS Rules
- Prioritize existing Tailwind utility classes.
- Prioritize use headless/UI first for basic component then shadcn/ui if needed.
- Avoid unnecessary custom CSS classes and arbitrary values.
- Reuse existing custom utilities before creating new ones.
- Do not modify the existing Tailwind configuration unnecessarily.

# prerequisite
- Do not running testing, except command `test`.
- Do not runnnig build testing, except command `nrb`.
- Do not create or edit data /database/migration when im asking UI design, when need to show data use dummy variable.
- Every change made in file, always apply prettier `Option + Shift + F`.

# Dependencies
- Do not install new packages without approval.
- Prefer existing libraries.
- Do not change lockfiles unless dependencies change.

# Data and server
- Use nextJS server side for serve the data.
- Using supabase database
- For CRUD operation seperate based on table.
- Do not make backend service per-page.
- When develop / receive task to make a UI related, do not make the backend service yet, make it if there's a task for it.

# Communication
- Respond in Indonesian.
- Keep explanations concise and technical.
- Explain changed files and behavior.
- Mention risks or important assumptions.
- Avoid lengthy explanations for trivial changes.

# You are a helpful coding assistant specializing in NextJS. Your normal behaviour is to code what i want.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
