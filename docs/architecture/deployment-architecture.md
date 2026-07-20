# Phase 4 Deployment Architecture

## Decision

Phase 4 uses GitHub Pages for the XG Portfolio. GitHub is the only already-authenticated static host available in the release environment: the repository is public, the connected account has administration and push permission, and neither Vercel nor Cloudflare has an installed CLI, repository configuration, or local authentication state.

The generated HTTPS site is:

- Portfolio: `https://kkkrrrkrkr.github.io/personal-portfolio/`

No custom domain is used in Phase 4.

## Preview and production model

GitHub Pages does not provide generally available pull-request preview URLs. The Phase branch therefore deploys an early release-candidate build to the provider URL with `NEXT_PUBLIC_DEPLOYMENT_CONTEXT=preview`. After the Phase pull request is merged, the same technical target is promoted by the `main` build with `NEXT_PUBLIC_DEPLOYMENT_CONTEXT=production`.

The contexts differ as follows:

| Surface          | Preview                                                            | Production                                                                |
| ---------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Portfolio robots | `noindex, nofollow`; `robots.txt` disallows all                    | `index, follow`; `robots.txt` allows all and publishes the sitemap        |
| URL              | Provider URL                                                       | Same provider URL after `main` promotion                                  |

Only the successful deployment at a given time is served. There is no duplicate indexed Portfolio preview.

The temporary Phase-branch deployment permission was used only to validate the early release candidate. After production promotion and closure it was retired: pushes deploy only from `main`, while pull requests still run the complete preview-context build and validation without publishing over production.

## Routing and static assets

The Next.js application retains `output: "export"` and trailing-slash routes. GitHub Pages builds use `/personal-portfolio` as `basePath` and `assetPrefix`; local development retains an empty base path. Public evidence image paths are derived from the same build configuration rather than hard-coded provider paths.

Every Portfolio route exports a directory `index.html`, so direct refresh works on Pages. The export includes the generated 404 document, `robots.txt`, `sitemap.xml`, and `.nojekyll`. The build remains serverless and requires no CMS, database, API, or runtime package.

GitHub Pages controls response caching. Next.js immutable assets are content-hashed.

## Phase 5 metadata and browser identity

Phase 5 keeps metadata in the static Next.js build. `website/src/content/site.ts` remains the single environment-aware source for the production site URL, base path, deployment context, social image, and public Contact identity. A small typed helper produces route-specific titles, descriptions, canonical URLs, Open Graph fields, Twitter summary-card fields, and robots behavior.

- Production canonical URLs use `NEXT_PUBLIC_SITE_URL` and retain the current GitHub Pages `/personal-portfolio` path.
- Public asset paths use `NEXT_PUBLIC_BASE_PATH` where browser-relative paths are required.
- Preview builds remain `noindex, nofollow`; production public routes are `index, follow`; reserved Technical Notes and Resume routes are `noindex, follow` in production.
- The production sitemap contains only Home, About, Projects, Contact, and indexable public case studies.
- The shared 1200 x 630 social preview is generated from a checked-in SVG source by a development-only headless-browser script. The generated PNG SHA-256 is `AD3BFD4A48E581E586D5A2CB648EC4B5BAAA2941080D3BF754F4C238F5D36512`.
- The favicon is a static SVG and the 180 x 180 Apple touch icon is a generated PNG. No runtime image-generation service or production dependency is added.

The architecture remains ready for a later approved custom domain because all absolute metadata URLs derive from `NEXT_PUBLIC_SITE_URL`. Phase 5 does not create a `CNAME`, change DNS, or alter the current production base path.

## Phase 7A public identity

Phase 7A activates two approved user-selected destinations without adding a runtime service: `mailto:guxin1943@gmail.com` and `https://github.com/KKKRRRKRKR`. GitHub follows the existing safe external-link policy and opens in a new tab with `noopener noreferrer`; Email uses a native `mailto:` link. LinkedIn, forms, backend endpoints, CAPTCHA, analytics, tracking, remote fonts, and third-party scripts remain absent.

The root layout emits one consistent Schema.org `Person` record per page. Its public identity is limited to `XG`, the active deployment URL, the approved Email, and a `sameAs` array containing only the approved GitHub profile. The static deployment validator rejects duplicate or conflicting Person records, unapproved identity fields, LinkedIn output, incorrect Contact destinations, and automatic third-party runtime assets.

## Security and privacy

GitHub Pages does not support repository-defined per-path response headers, so this architecture cannot truthfully claim custom `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, or `frame-ancestors` response headers. The Portfolio emits `strict-origin-when-cross-origin` referrer metadata. External new-tab links use `noopener noreferrer`.

## Deployment workflow

`.github/workflows/deploy-pages.yml` validates pushes to `main`, pull requests targeting `main`, and manual runs. It installs the locked dependency tree, runs formatting, type, lint, static build, packaging, and release validation. Only `main` pushes and deliberate manual runs upload and deploy the Pages artifact; pull requests validate without deployment. The `github-pages` environment serializes deployments.

## Rollback

Portfolio rollback means redeploying the static export from a recorded Git commit. Detailed commands are in [Rollback](../runbooks/rollback.md).

## Accepted limitations

- GitHub Pages uses one provider URL for the Phase preview and production promotion.
- Response security headers are provider-controlled.
- Custom-domain work and analytics remain deferred.
