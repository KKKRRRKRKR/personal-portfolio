# Preview Deployment Runbook

## Purpose

Reproduce the noindex preview context locally or in pull-request validation. The temporary Phase-branch Pages deployment used for the Phase 4 release has been retired so a feature-branch push cannot overwrite production.

## Preconditions

- Pull request targets `main`, or a local branch is checked out for equivalent validation.
- Worktree is clean after the intended commits.
- The GitHub Pages workflow is enabled for the repository.

## Local preview-equivalent build

From `website/` in PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH='/personal-portfolio'
$env:NEXT_PUBLIC_SITE_URL='https://kkkrrrkrkr.github.io/personal-portfolio'
$env:NEXT_PUBLIC_DEPLOYMENT_CONTEXT='preview'
npm ci
npm run format:check
npm run typecheck
npm run lint
npm run build:deploy
npm run validate:deploy -- --context=preview
```

From the repository root, run the browser-equivalent checks:

```powershell
node scripts/browser-smoke.mjs
```

## Validate through a pull request

Open or update a pull request targeting `main`. `.github/workflows/deploy-pages.yml` builds and validates the preview context but does not upload or deploy it. GitHub Pages is the production target only; use the local static output for visual preview unless a future architecture explicitly provisions an isolated preview host.

## Required local preview checks

Open the locally served preview and confirm:

- Portfolio `robots.txt` disallows crawling and page metadata is `noindex, nofollow`.
- Home, About, Projects, Contact, CPG detail, reserved routes, and an unknown route respond as documented.
- No employer branding, private contact details, or unexpected external runtime requests appear.

Record the validation workflow identity and local preview results without calling them a public deployment.
