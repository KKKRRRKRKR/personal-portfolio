# Portfolio Roadmap

## Current state

The public MVP, custom-domain cutover, and first custom-domain production validation are complete. Production deploys from `main` through GitHub Actions Pages.

Phase 6A readiness, [Phase 6B custom-domain cutover](./roadmap/phase-6b-custom-domain-cutover.md), and [Phase 6C production validation and release closure](./validation/phase-6c-production-validation.md) are complete. The canonical production domain is `https://gu-xin.com/`; the former GitHub project URL is a legacy and rollback reference.

- Portfolio: `https://gu-xin.com/`
- Compliance Plan Generator: public case study only; still in active development
- Technical Notes and Resume: reserved, noindex routes outside primary navigation

## Completed foundations

1. Repository structure and public-safety baseline
2. Next.js static website foundation and quality checks
3. Engineering Evidence Editorial design system and responsive core pages
4. Reusable project/tool content contract
5. GitHub Pages production workflow, release records, and rollback runbooks

## Next work

- Maintain dependencies, links, accessibility, and public content through small reviewed changes.
- Keep the Compliance Plan Generator private-tool boundary until its separate public-demo gate is satisfied.
- Maintain the custom-domain production and `github-pages` rollback-readiness gates through small reviewed changes.
- Keep Technical Notes, Resume, and any analytics work separately scoped.

The detailed implementation history remains in [Development Roadmap](./roadmap/development-roadmap.md), and [Phase 6 Production Closure](./releases/phase-6-production-closure.md).
