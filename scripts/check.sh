set -eu
uv sync --locked
uv run ruff format --check .
uv run ruff check .
uv run mypy src
uv run pytest
uv run python examples/solve.py
node tests/math.mjs
bash scripts/build.sh
uv run python tests/browser.py
uv build
