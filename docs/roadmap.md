# Portfolio Roadmap

## Current state

The public MVP is complete. The production Portfolio is deployed from `main` through GitHub Pages.

Phase 6A custom-domain readiness is complete. [Phase 6B cutover preparation](./roadmap/phase-6b-custom-domain-cutover.md) is in progress in open draft PR #7; it has not been merged or deployed. `gu-xin.com` remains unbound and not live, and the GitHub project Pages URL remains production.

- Portfolio: `https://kkkrrrkrkr.github.io/personal-portfolio/`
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
- Review the Phase 6B cutover pull request, but do not merge it until the documented manual DNS, Pages-binding, verification, and rollback gates are ready.
- Keep Technical Notes, Resume, and any analytics work separately scoped.

The detailed implementation history remains in [Development Roadmap](./roadmap/development-roadmap.md).
