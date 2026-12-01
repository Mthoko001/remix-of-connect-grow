# Run GrowMeOnline locally on Windows

Set up the existing repository for local development in Claude Code while continuing to use the current Lovable Cloud backend. This is a setup and documentation change only: no marketplace features, database schema, accounts, or deployment behavior will change.

## Changes

1. **Add a safe environment template**
   - Create `.env.example` with placeholders for the required public connection settings: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_SUPABASE_PROJECT_ID`.
   - Include clearly marked optional sections for user-owned Chatwoot and Yoco credentials.
   - Do not place real credentials in the template or repository. The existing `.gitignore` already excludes the local `.env` file.

2. **Write Windows-specific setup instructions**
   - Update the README’s Getting Started section for Git, Node.js LTS, npm, and Claude Code on Windows.
   - Document cloning `https://github.com/Mthoko001/GrowMeOnline.git`, opening the folder, installing with `npm install`, copying `.env.example` to `.env` in PowerShell, filling in the values, and starting with `npm run dev`.
   - Include local build, preview, lint, and test commands, plus the normal Git workflow for sending changes back through a pull request.

3. **Cover local sign-in and integrations**
   - Document how to allow the local `/auth/callback` address for email confirmation and Google sign-in, using the actual address and port printed by the development server.
   - Explain that local changes use the existing live backend, so test accounts and test records should be used.
   - Clearly mark managed Lovable AI and email credentials as unavailable for export; those features must be tested in Lovable Preview or the published app. Do not request the unavailable privileged backend key.

4. **Verify the setup**
   - Confirm the template contains no real secrets and the local `.env` remains excluded from Git.
   - Run the existing tests and production build after the documentation/template changes.
   - Finish with a short Windows checklist for Claude Code. The actual launch on your PC cannot be verified from this environment.

## Technical details

- Use the existing npm scripts: `dev`, `build`, `preview`, and `lint`; run the existing Vitest tests directly because there is currently no npm test script.
- No new dependencies, database migrations, authentication rewrites, or application-code changes are needed.
- Keep all private integration values unprefixed and server-only; only the existing `VITE_` connection values are browser-visible.
