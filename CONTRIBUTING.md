# Contributing

## Development

1. Clone the repository via `git clone git@github.com:blue-tomato/blueto.git`
2. Run `direnv allow` inside of it, so [devbox](https://www.jetify.com/devbox) provides Node, or install the Node version `devbox.lock` names yourself
3. Run `npm ci`
4. Run `npm run dev`

| Command                   | What it does                                                          |
| ------------------------- | --------------------------------------------------------------------- |
| `npm run dev`             | Storybook on port 6006                                                |
| `npm run lint`            | Formats everything with dprint and applies oxlint's fixes             |
| `npm run check`           | Checks formatting, lints, type-checks and tests without writing       |
| `npm test`                | Tests the changelog parser and the repository's changelog             |
| `npm run notes`           | Prints the version and the release notes `CHANGELOG.md` would publish |
| `npm run build`           | Builds the library into `lib/`                                        |
| `npm run build:storybook` | Builds the static Storybook into `storybook-static/`                  |
| `npm run build:analyze`   | Shows what the library build is made of                               |

Pull requests go into `main`. They need an approving review and a green **Check**: formatting, lint, types, tests and both builds.

## Releasing

[`CHANGELOG.md`](CHANGELOG.md) is the release button. Add a version section to it in [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) form and push it to `main`; that is the whole of it. The version, the tag, the npm package's version and the release notes all come from that one section, so `package.json` carries no version.

A section may open with `### Highlights` above the categories: the few bullets somebody skims to learn what the release is about, each restating an entry below it. A release that amounts to bug fixes has none. The section is written when the release is cut, from the commits since the last tag, so there is no `[Unreleased]` heading and a push that is not a release leaves the file untouched.

The **Release** workflow runs when **Check** passes on `main`, reads the newest section, and stops when its GitHub release is already published, which is what nearly every push does. Otherwise it tags the commit, publishes the package to npm through npm's trusted publishing, publishes the GitHub release with the section as its notes, and deploys the Storybook to [blueto.blue-tomato.com](https://blueto.blue-tomato.com).

A release that failed before its GitHub release is finished by re-running the workflow: an existing tag is reused and its own commit released, and a version npm already has is not published again. A failed Storybook deploy is re-run as that one job. `npm test` holds the file to its format: versions are three numbers and move one step at a time, so after 1.11.0 the file may say 1.11.1, 1.12.0 or 2.0.0 and nothing else, and a `[YANKED]` section is never published again.
