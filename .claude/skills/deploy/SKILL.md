---
name: deploy
description: Deploy the current commit to staging. Runs all tests, builds the production bundle, then pushes to the staging branch on origin.
disable-model-invocation: true
---

# Deploy to staging

Do these steps in order. If one fails, stop, show the relevant output, and do not push. Do not fix code, skip tests, or work around a failure unless the user asks.

## 1. Check the starting point

- Run `git status --porcelain`. If it prints anything, stop and list the files: the tests and build would cover changes that the push leaves out. Do not commit or stash them unasked.
- Record the commit with `git rev-parse HEAD`. This is the commit to deploy.

## 2. Run all tests

- Read `scripts.test` in `package.json`. If it is missing, or is only a placeholder, stop and say: "Deploy stopped: this project has no tests." Lint or a successful build does not replace tests.
- Run the whole suite once with `npm test`, not in watch mode (for Vitest, `npm test -- --run`).
- Every test must pass. A run that finds no tests is a failure.

## 3. Build the production bundle

- Run `npm run build`. It must exit successfully. The large chunk warning is not a failure.
- `dist/` is gitignored. Do not commit it: the build proves that the commit builds, and staging receives the source.

## 4. Push to staging

- Check that `git rev-parse HEAD` still matches the recorded commit and that `git status --porcelain` is still empty. If not, stop.
- Run `git push origin <commit>:refs/heads/staging`, using the full recorded hash. This creates the branch on the first deploy.
- Push only to `origin`, never to `upstream`, and only to `staging`, never to `main`.
- Never force-push. If the push is rejected, stop and show which commits staging has that this one lacks (`git fetch origin staging`, then `git log --oneline <commit>..FETCH_HEAD`).

## 5. Verify and report

- Run `git ls-remote --heads origin staging` and check that the hash matches the recorded commit.
- Report the test result, the build result, and the commit now on staging.
- No host is connected to the staging branch yet, so do not claim that a site is live or give a URL.
