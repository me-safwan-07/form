# Playform

<img src="https://wakatime.com/badge/github/me-safwan-07/form.svg" alt="wakatime" />

Playform is a platform for building and sharing forms. You create a form in an editor with a live preview, publish it, and collect responses through a shareable link.

> **Status:** work in progress. See [Current limitations](#current-limitations).

## Features

- Email/password and Google sign-in (NextAuth)
- Organizations, products and environments, with an onboarding flow
- Form editor with live preview, welcome card, and adding, duplicating, deleting and moving questions
- Free text questions (text, email, URL, number, phone)
- Public form pages at `/s/[formId]`
- Client API for recording displays and responses
- Emails built with React Email and sent with Nodemailer
- Error monitoring with Sentry and analytics with PostHog

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS, Radix UI, Framer Motion |
| Database | Prisma with the Accelerate extension |
| Auth | NextAuth v4 |
| Forms and validation | React Hook Form, Zod |
| Editor and drag and drop | Lexical, dnd-kit |

## Getting started

### Prerequisites

- Node.js 18.18 or later
- npm
- A database matching the datasource in `prisma/schema.prisma`

### Installation

```bash
git clone https://github.com/me-safwan-07/form.git
cd form
npm install
```

### Environment variables

Create a `.env` file in the project root. Check `packages/lib/env.ts`, `packages/lib/constants.ts` and `prisma/schema.prisma` for the full list and exact names.

```env
# Database
DATABASE_URL=

# App and auth
WEBAPP_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=

# Email (optional; emails are skipped without SMTP host and port)
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
SMTP_SECURE_ENABLED=
MAIL_FROM=

# Analytics (optional)
NEXT_PUBLIC_POSTHOG_API_KEY=
NEXT_PUBLIC_POSTHOG_API_HOST=

# Debug logging (optional)
DEBUG=
```

Google sign-in also needs OAuth credentials. See `packages/lib/authOptions.ts` for the variable names.

### Database setup

```bash
npm run db:generate
npx prisma db push
```

### Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production, then generate the Prisma client |
| `npm run start` | Start the production server |
| `npm run lint` | Run the linter |
| `npm run db:generate` | Generate the Prisma client |

## Project structure

```
app/                 Routes, layouts and API handlers
  (app)/             Dashboard, onboarding and form editor
  (auth)/            Login and signup
  s/[formId]/        Public form pages
  api/               Auth, user and client APIs
packages/
  api/               API client used by public forms
  database/          Prisma client
  email/             Email templates and sending
  FormInline/        Form renderer
  lib/               Services, caching and utilities
  types/             Shared types and schemas
  ui/                UI components
prisma/              Database schema
```

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/v1/client/[environmentId]/displays` | Record a form display |
| PUT | `/api/v1/client/[environmentId]/displays/[displayId]` | Update a display |
| POST | `/api/v1/client/[environmentId]/responses` | Create a response |
| PUT | `/api/v1/client/[environmentId]/responses/[responseId]` | Update a response |
| GET | `/api/v1/og` | Generate a link preview image |

## Deployment

The project includes a `vercel.json` for Vercel and uses Next.js `standalone` output for self-hosting. Set the environment variables on your host. Before deploying your own copy, replace the Sentry DSN, organization and project in the Sentry config files and `next.config.ts`.

## Current limitations

- Only free text questions are rendered. Single-select can be added in the editor but is not yet supported in the form.
- The Styling and Settings tabs have no content yet.
- Drag-and-drop reordering does not apply the new order.
- The Required and Long Answer switches are not wired up.

## Contributing

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit your changes.
4. Open a pull request.

## Acknowledgements

Parts of this project are based on or modeled after [Formbricks](https://github.com/formbricks/formbricks).
