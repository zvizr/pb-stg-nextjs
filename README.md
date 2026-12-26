# pb-stg-nextjs

Minimal Next.js 16 test fixtures:
- `app-standard/` — App Router (`next start`, npm, SSR, API, `_next/image`, middleware, ISR, Server Action, Suspense streaming)
- `app-standalone-pnpm/` — App Router (`output: 'standalone'`, pnpm, symlinked public asset, `/api/data-marker`)
- `mono-tracing/apps/web/` — monorepo subdir (`output: 'standalone'` with `outputFileTracingRoot`)
- `mono-subdir/apps/web/` — subdir (`output: 'standalone'` without parent `outputFileTracingRoot`)
- `app-export/` — static export (`output: 'export'`)
- `app-nolock/` — missing lockfile
- `app-badbuild/` — intentional TypeScript compile error
