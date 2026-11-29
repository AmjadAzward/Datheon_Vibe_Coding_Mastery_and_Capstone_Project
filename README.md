# Nexora AI — Intelligent Business Workspace

A starter SaaS capstone project for the Datheon Vibe Coding Mastery program.

## Included in this starter
- Responsive marketing landing page
- Dark/light mode toggle
- Persisted lead capture form
- Supabase registration, login, logout, and protected dashboard
- Authenticated task CRUD with Supabase Realtime
- Server-side OpenAI generation and saved AI history
- Supabase browser client helper
- Supabase SQL schema with Row Level Security policies
- Secure server-side OpenAI API route
- Next.js + TypeScript + Tailwind CSS foundation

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

## Suggested next milestones
- Implement Supabase sign-up, sign-in, sign-out, and protected routes.
- Replace local task state with authenticated Supabase CRUD.
- Add Supabase Realtime subscriptions.
- Persist lead form submissions.
- Add AI generation UI and persist outputs.
- Add automated tests, error states, and accessibility review.

## Repository
Suggested name: `Datheon_Vibe_Coding_Mastery_&_Capstone_Project`
