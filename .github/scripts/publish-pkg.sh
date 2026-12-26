#!/usr/bin/env bash
# Publishes packages/core (package.json, dist, src, README) as a commit of the
# package branch and tags it v<version>.
#
# The package.json that is published has no `scripts` and no
# `devDependencies`. The apps install the kit as a git dependency, and npm
# "prepares" a git dependency whose manifest has a build script: it installs
# every devDependency of the kit inside each app install. With the 3.2.7 tools
# that install crashed npm 10.8 on Node 20 (the app images) and no app could
# install the kit. What is published is already built: nothing to prepare.
#
# A published version is never rewritten: the apps pin the commit, and a tag
# that moves would name two different packages. So:
#   - same content as the branch head: nothing to commit (a re-run, or a push
#     that only touched the Worker);
#   - different content and the tag of this version already exists: error,
#     the version was not bumped;
#   - otherwise: one commit, one new tag, no force.
#
# Usage: publish-pkg.sh <package-branch>     (run from the repo root, after the build)
set -euo pipefail

# Everything runs inside main: bash must have read the whole script before the
# checkout below removes this file from the tree.
main() {
  BRANCH="${1:?package branch, for example pkg-v3}"
  REMOTE="${PUBLISH_REMOTE:-origin}"
  SOURCE_SHA="${GITHUB_SHA:-$(git rev-parse HEAD)}"
  STAGE="$(mktemp -d)"

  VERSION="$(node -p "require('./packages/core/package.json').version || ''")"
  if [ -z "$VERSION" ]; then
    echo "::error::packages/core/package.json has no version"
    exit 1
  fi
  TAG="v${VERSION}"

  for required in packages/core/package.json packages/core/dist packages/core/src packages/core/README.md; do
    if [ ! -e "$required" ]; then
      echo "::error::$required is missing: build the package before publishing"
      exit 1
    fi
  done

  node .github/scripts/consumer-manifest.mjs packages/core/package.json "$STAGE/package.json"
  cp -r packages/core/dist "$STAGE/"
  # The source travels with the package: the monorepo Storybook reads each
  # component's props from it (its manifest refuses dist files).
  cp -r packages/core/src "$STAGE/"
  cp packages/core/README.md "$STAGE/"

  git config user.name "github-actions[bot]"
  git config user.email "github-actions[bot]@users.noreply.github.com"

  if git ls-remote --exit-code --heads "$REMOTE" "$BRANCH" >/dev/null; then
    git fetch "$REMOTE" "$BRANCH"
    git checkout -B "$BRANCH" FETCH_HEAD
  else
    git checkout --orphan "$BRANCH"
    git rm -rf --quiet .
  fi

  # Only the package is left in the tree.
  find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
  cp -r "$STAGE"/. .
  git add -A

  if git diff --cached --quiet; then
    echo "$BRANCH already holds this build of ${TAG}: nothing to commit"
  else
    if tag_exists "$TAG" "$REMOTE"; then
      echo "::error::${TAG} is already published and this build differs from it. Bump the version in packages/core/package.json."
      exit 1
    fi
    git commit --quiet -m "Release ${TAG} (source ${SOURCE_SHA})"
    git push "$REMOTE" "$BRANCH"
  fi

  if tag_exists "$TAG" "$REMOTE"; then
    echo "${TAG} is already on the remote"
  else
    git tag "$TAG"
    git push "$REMOTE" "$TAG"
  fi
}

tag_exists() {
  git ls-remote --exit-code --tags "$2" "refs/tags/$1" >/dev/null
}

main "$@"
