#!/usr/bin/env bash
set -euo pipefail

# Run from the site directory, regardless of where this script is called.
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

# Install dependencies with `bundle install` before the first run.
exec bundle exec jekyll serve "$@"
