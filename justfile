default: check

[group('check')]
check: validate-frontmatter lint-markdown lint-vale check-integrity

[group('check')]
validate-frontmatter:
  @sval validate --config-from-vscode

[group('check')]
lint-frontmatter-staged:
	@sval validate --config-from-vscode --staged-paths

[group('check')]
lint-markdown:
	markdownlint-cli2

[group('check')]
lint-markdown-staged:
	@git diff --cached --name-only -z --diff-filter=ACMR -- '*.md' | xargs -0 -r markdownlint-cli2

[group('check')]
lint-vale:
	@find . -name '*.md' -not -path './.git/*' -print0 | xargs -0 -r vale --config=.vale.ini

[group('check')]
lint-vale-staged:
	@git diff --cached --name-only -z --diff-filter=ACMR -- '*.md' | xargs -0 -r vale --config=.vale.ini

install:
	@p="$(git rev-parse --git-path hooks)/pre-commit"; printf '%s\n' '#!/usr/bin/env bash' 'set -euo pipefail' '' 'cd "$(git rev-parse --show-toplevel)"' 'exec just pre-commit' > "$p"; chmod +x "$p"

pre-commit: lint-frontmatter-staged lint-markdown-staged lint-vale-staged

import 'queries/justfile'
