This is a Compliance Officer Engine UI built with Next.js.

## Getting Started

Environment setup:

1) Copy `.env.example` to `.env.local` and fill values:

```
AUTH_USER_EMAIL=co@example.com
AUTH_USER_PASSWORD=co-demo
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-me
GCP_PROJECT_ID=your-gcp-project
VERTEX_LOCATION=us-central1
VERTEX_MODEL=gemini-1.5-pro
```

2) Install deps and run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open http://localhost:3000 and sign in using the credentials above.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

Key features:

- Authenticated dashboard (NextAuth v5 beta, credentials)
- Chat-style workspace with jurisdiction/sector/document selectors
- Gemini Vertex AI API proxy with RAG corpus toggles (stub)
- Rich text drafting canvas (Lexical) and export to DOCX/PDF

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

Deployment notes:

- Ensure service account credentials for Vertex AI are available to the runtime (e.g., GOOGLE_APPLICATION_CREDENTIALS)
- Configure allowed origin and secrets in the hosting platform
