# Nexora AI — Intelligent Business Workspace

A starter SaaS capstone project for the Datheon Vibe Coding Mastery program.

## Implemented features
- Responsive marketing landing page
- Dark/light mode toggle
- Supabase-persisted lead capture form
- Supabase registration, login, logout, and protected dashboard
- Authenticated task create, update, complete, and delete workflows
- Supabase Realtime updates for tasks
- Server-side OpenAI generation with saved AI history
- Supabase browser/server client helpers
- Supabase SQL schema with Row Level Security policies
- Secure server-side OpenAI API route
- Nexora browser icon and app metadata
- Next.js 14, TypeScript, and Tailwind CSS foundation

> Supabase and OpenAI credentials are required for live backend features.

## Requirements
- Node.js 18.17 or later
- npm
- Supabase account (for backend features)
- OpenAI API key (for AI endpoint)

## Run locally
1. Extract the ZIP.
2. Open the `Nexora_AI` folder in Cursor or VS Code.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env.local`.
5. Add your Supabase URL, Supabase anon key, and OpenAI API key as needed.
6. Start the development server:
   ```bash
   npm run dev
   ```
7. Open http://localhost:3000

The landing page and demo dashboard can be explored without credentials. Supabase and AI features require their environment variables and additional integration.

## Supabase setup
1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. Copy Project URL and anon/public key from Project Settings → API into `.env.local`.
5. Configure authentication providers and redirect URLs before enabling sign-in.

Never expose a Supabase service-role key or OpenAI key in browser code. Keep secrets in server-only environment variables.

## Configured Supabase project

This workspace is configured for:

- Project name: `Nexora AI`
- Project reference: `oymqmivmxlhbfhjcoiml`
- Project URL: `https://oymqmivmxlhbfhjcoiml.supabase.co`
- Local environment file: `.env.local`
- Local auth callback: `http://localhost:3000/auth/callback`

The database schema, RLS policies, profile trigger, indexes, and task Realtime publication have been applied.

## OpenAI API key setup

Create a dedicated key at https://platform.openai.com/api-keys and save it directly into `.env.local` as `OPENAI_API_KEY=...`. Do not paste the key into chat, source code, a `NEXT_PUBLIC_` variable, or a commit. Restart `npm run dev` after saving it. The API key should have access to the project containing the model you intend to use.

## AI endpoint
`POST /api/ai`

Example request:
```json
{ "prompt": "Turn these notes into a short project plan: ..." }
```

Example response:
```json
{ "result": "..." }
```

Requires `OPENAI_API_KEY` on the server.

## Deploy to Vercel
1. Push this repository to GitHub.
2. Import the repository into Vercel.
3. Add environment variables in Vercel Project Settings.
4. Deploy and configure your custom domain.
5. Verify HTTPS, authentication redirect URLs, database policies, and AI endpoint in production.

## Production deployment
- Deployments are hosted on Vercel.
- Production alias: `https://nexora-ai-gamma-sage.vercel.app`
- GitHub repository: `https://github.com/AmjadAzward/Datheon_Vibe_Coding_Mastery_and_Capstone_Project`
- Add a custom domain in Vercel, configure Supabase redirect URLs, and verify environment variables before public launch.

## Verification checklist
- Landing page renders on desktop and mobile.
- Dark and light themes work.
- Leads are inserted into Supabase.
- Registration, login, logout, and protected routes work.
- Task CRUD and Realtime updates work for the signed-in user.
- AI prompts require authentication and return formatted results.
- AI generations are saved to Supabase.
- Production build completes successfully.

## Repository
GitHub: `AmjadAzward/Datheon_Vibe_Coding_Mastery_and_Capstone_Project`
