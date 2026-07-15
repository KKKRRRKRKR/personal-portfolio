# Phase 4 Rollback Runbook

## Rollback triggers

Rollback when the public Portfolio exposes sensitive content, loses a critical route or control, or fails a required production check that cannot be safely corrected immediately.

## Portfolio rollback

1. Identify the last validated production commit and its GitHub Pages deployment.
2. Create a reviewable revert of the release commit(s); do not force-push `main`.
3. Run the production-equivalent build and validation from [Production Deployment](./production-deployment.md).
4. Merge the revert and allow the `main` Pages workflow to redeploy.
5. Test the provider URL and record the replacement deployment identity.

GitHub Pages keeps deployment history in the `github-pages` environment. A prior deployment is also recoverable by rebuilding its recorded Git commit rather than relying on mutable local output.

## Verification

- CPG remains unchanged and has no live tool.
- Robots behavior matches the restored deployment context.
- No force push or destructive history rewrite occurred.
