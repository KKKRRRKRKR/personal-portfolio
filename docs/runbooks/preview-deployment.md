# Preview Deployment Runbook

## Purpose

Reproduce the noindex preview context locally or in pull-request validation. The temporary Phase-branch Pages deployment used for the Phase 4 release has been retired so a feature-branch push cannot overwrite production.

## Preconditions

- Pull request targets `main`, or a local branch is checked out for equivalent validation.
- Worktree is clean after the intended commits.
- The GitHub Pages workflow is enabled for the repository.

## Local preview-equivalent build

From `website/` in PowerShell:

```text
npm ci
npm run format:check
npm run typecheck
npm run lint
npm run build:validate:preview
```

From the repository root, run the browser-equivalent checks:

```text
node scripts/browser-smoke.mjs --profile=github-pages
```

## Validate through a pull request

Open or update a pull request targeting `main`. `.github/workflows/deploy-pages.yml` builds and validates the preview context but does not upload or deploy it. GitHub Pages is the production target only; use the local static output for visual preview unless a future architecture explicitly provisions an isolated preview host.

## Required local preview checks

Open the locally served preview and confirm:

- Portfolio `robots.txt` disallows crawling and page metadata is `noindex, nofollow`.
- Home, About, Projects, Contact, CPG detail, reserved routes, and an unknown route respond as documented.
- No employer branding, private contact details, or unexpected external runtime requests appear.

Record the validation workflow identity and local preview results without calling them a public deployment.
