# Portfolio Rollback Runbook

## Rollback triggers

Rollback when the public Portfolio exposes sensitive content, loses a critical route or control, or fails a required production check that cannot be safely corrected immediately.

## Portfolio rollback

1. Identify the last validated production commit and its GitHub Pages deployment.
2. Create a reviewable revert of the release commit(s); do not force-push `main`.
3. Run the production-equivalent build and validation from [Production Deployment](./production-deployment.md).
4. Merge the revert and allow the `main` Pages workflow to redeploy.
5. Test the canonical production URL and record the replacement deployment identity.

GitHub Pages keeps deployment history in the `github-pages` environment. A prior deployment is also recoverable by rebuilding its recorded Git commit rather than relying on mutable local output.

### Phase 5 metadata and asset rollback

If Phase 5 introduces a critical canonical, indexing, privacy, social-preview, or browser-identity failure, revert the Phase 5 merge through a reviewed pull request. Rebuild in both preview and production contexts and confirm:

- approved production routes regain the last validated canonical and metadata output;
- preview routes remain noindex and the preview sitemap remains empty;
- Technical Notes and Resume remain noindex and absent from navigation and sitemap;
- Contact placeholders remain noninteractive and contain no private destination;
- the shared social preview and icons either match the last validated release or are removed together with their metadata references.

Do not use a temporary custom domain, publish a Contact destination, or weaken metadata validation as a rollback shortcut.

### Phase 7A public contact rollback

If an approved public Contact destination or Person identity record is incorrect, revert the Phase 7A merge through a reviewed pull request and redeploy the last validated custom-domain artifact. Confirm that Contact, metadata, structured data, sitemap, robots, privacy validation, and browser smoke results match the selected rollback commit.

Do not replace the approved destinations with an inferred social profile, contact form, backend, CAPTCHA, analytics, tracking, or inaccessible script-based email treatment.

### Phase 6 custom-domain rollback

If application content is faulty but DNS, the Pages binding, and HTTPS are healthy, revert the faulty release through a reviewed pull request and redeploy a known-good `custom-domain` artifact. Revalidate the apex, `www` redirect, metadata, assets, sitemap, robots, and privacy boundaries.

If the custom-domain binding, DNS, or certificate state is faulty and a full domain rollback is required:

1. Stop further cutover changes and record the failing deployment and public behavior.
2. Restore the deployable workflow to the validated `github-pages` profile and rebuild its known-good project-path artifact.
3. Remove `gu-xin.com` from repository **Settings → Pages** when the binding must be withdrawn.
4. Remove the four cutover apex `A` records and the cutover `www` `CNAME` from Cloudflare.
5. Retain the GitHub account-level ownership-verification TXT record.
6. Deploy the reviewed `github-pages` artifact from `main`.
7. Verify `https://kkkrrrkrkr.github.io/personal-portfolio/`, all Portfolio routes and assets, metadata, robots, and sitemap.

Do not add a repository `CNAME` file, enable Cloudflare proxying as a rollback shortcut, remove the ownership-verification TXT record, force-push, or rewrite history.

## Verification

- CPG remains unchanged and has no live tool.
- Robots behavior matches the restored deployment context.
- No force push or destructive history rewrite occurred.
