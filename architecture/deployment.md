# Deployment

```mermaid
flowchart LR
    A[Local Development] --> B[Git Commit]
    B --> C[Push to GitHub]
    C --> D[Vercel Import]
    D --> E[Production Deployment]
    E --> F[Live Demo URL]
```

## Steps

1. Build locally with `pnpm build`.
2. Push to GitHub repository `02-saas-dashboard`.
3. Import repository into [Vercel](https://vercel.com/).
4. Deploy with default Next.js settings (Framework Preset: Next.js).
5. Copy the production URL.
6. Replace `https://saas-dashboard-website.vercel.app` in `README.md` and `.env.example` if your URL differs.
7. Add live URL to GitHub repository **About** section → **Website**.
8. Add live URL to portfolio hub and LinkedIn post.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Public site URL for metadata and links |

Copy `.env.example` to `.env.local` for local development.
