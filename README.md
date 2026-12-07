# shendyppy.vercel.app

Personal site of Shendy Putra Perdana Yohansah: Product Analyst with a frontend-focused full stack background.

Next.js 16 (App Router, fully static) + React 19 + Tailwind CSS 4. Content is typed data in
`apps/web/src/content/`; there is no database.

```bash
cd apps/web
npm install
npm run dev      # http://localhost:3000
npm test         # Vitest
npm run build
```

Deployed on Vercel from `development`. No environment variables are required;
`NEXT_PUBLIC_SITE_URL` overrides the canonical URL on preview deploys.

Project conventions for people and AI agents (one file, no copy under `apps/web`): [AGENTS.md](AGENTS.md).
