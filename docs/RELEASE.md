# Release and npm publish

This repository publishes to npm and deploys Storybook from GitHub Actions.

Workflow files:
- `.github/workflows/publish-npm.yml`
- `.github/workflows/storybook-pages.yml`

## One-time setup

1. Create an npm automation token with publish rights.
2. Add it to GitHub repository secrets as `NPM_TOKEN`.
3. Ensure the package name in `package.json` is the npm package you want to publish.

## Release flow

From your local clone, after changes are merged and `main` is up to date, you can use the interactive helper:

```bash
pnpm release
```

The helper can:
- choose release bump (`patch`, `minor`, `major`, `prerelease`, or custom version)
- run `typecheck` and `build`
- run `npm publish --dry-run`
- create the release commit + tag via `npm version`
- push commit + tags to trigger GitHub Actions

If you prefer manual commands, use the following:

1. Pull latest changes:

```bash
git checkout main
git pull
```

2. Bump version (this creates both a commit and a `vX.Y.Z` tag):

```bash
npm version patch
```

Use `minor` or `major` when needed:

```bash
npm version minor
```

3. Push commit and tag:

```bash
git push
git push --tags
```

4. GitHub Actions trigger after release push:
   - **npm publish workflow** runs:
     - version/tag validation
     - `pnpm install --frozen-lockfile`
     - `pnpm run typecheck`
     - `pnpm run build`
     - `npm publish --access public --provenance`
   - **storybook deploy workflow** runs on push to `main`:
     - `pnpm install --frozen-lockfile`
     - `pnpm storybook:build`
     - GitHub Pages deploy

## Important guardrail

The workflow fails if the tag does not match `package.json` version.

Example:
- tag `v1.2.3`
- `package.json` version must be `1.2.3`

Storybook deployment is independent of npm publish and reflects the current `main` branch.

## Troubleshooting

- **Publish step fails with auth error**: verify `NPM_TOKEN` is set and has publish permissions.
- **Tag/version mismatch**: create the tag via `npm version ...` instead of manual tagging.
- **Storybook deploy not running**: verify changes are merged to `main` or trigger workflow manually.
- **Typecheck/build failure**: fix the errors and cut a new patch version (`npm version patch`) before retrying.
