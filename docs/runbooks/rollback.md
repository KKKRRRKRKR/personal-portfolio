# Portfolio Rollback Runbook

## Rollback triggers

Rollback when the public Portfolio exposes sensitive content, loses a critical route or control, or fails a required production check that cannot be safely corrected immediately.

## Portfolio rollback

1. Identify the last validated production commit and its GitHub Pages deployment.
2. Create a reviewable revert of the release commit(s); do not force-push `main`.
3. Run the production-equivalent build and validation from [Production Deployment](./production-deployment.md).
4. Merge the revert and allow the `main` Pages workflow to redeploy.
5. Test the provider URL and record the replacement deployment identity.

GitHub Pages keeps deployment history in the `github-pages` environment. A prior deployment is also recoverable by rebuilding its recorded Git commit rather than relying on mutable local output.

### Phase 5 metadata and asset rollback

If Phase 5 introduces a critical canonical, indexing, privacy, social-preview, or browser-identity failure, revert the Phase 5 merge through a reviewed pull request. Rebuild in both preview and production contexts and confirm:

- approved production routes regain the last validated canonical and metadata output;
- preview routes remain noindex and the preview sitemap remains empty;
- Technical Notes and Resume remain noindex and absent from navigation and sitemap;
- Contact placeholders remain noninteractive and contain no private destination;
- the shared social preview and icons either match the last validated release or are removed together with their metadata references.

Do not use a temporary custom domain, publish a Contact destination, or weaken metadata validation as a rollback shortcut.

## Verification

- CPG remains unchanged and has no live tool.
- Robots behavior matches the restored deployment context.
- No force push or destructive history rewrite occurred.
