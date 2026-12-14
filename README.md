# Relation-First Mathematics

[Interactive book](https://cenzwong.github.io/Relation-First-Mathematics/) · [English PDF](https://cenzwong.github.io/Relation-First-Mathematics/Relations.pdf) · [Playground](https://cenzwong.github.io/Relation-First-Mathematics/playground.html)

Two cubed gives eight. Cover the two and you have a root problem. Cover the three and you have a logarithm. Explore these choices through additive, multiplicative and exponential triangles, then compose them into paths. The book, software and diagrams received substantial AI assistance and await independent mathematical review.

## Reproduce the edition

Review mise.toml, then use the pinned Python, uv, Node and Quarto tools. The initial Typst render may need network access. Chromium requires its system libraries.

```sh
mise trust
mise install
mise exec -- uv sync --locked
mise exec -- uv run playwright install --only-shell chromium
mise exec -- bash scripts/check.sh
mise exec -- quarto preview book
```

For live editing use preview. For both formats and the working PDF download use the build script and serve the output at http://127.0.0.1:8000/. Individual steps from an activated mise shell follow.

```sh
uv run python examples/solve.py
uv run ruff format --check .
uv run ruff check .
uv run mypy src
uv run pytest
node tests/math.mjs
node scripts/figures.mjs
quarto render book --to typst --output-dir _pdf
quarto render book --to html
bash scripts/build.sh
uv run python tests/browser.py
uv build
uv run python -m http.server --bind 127.0.0.1 --directory book/_book 8000
```

```python
from relation_first import resolve
assert resolve("E", b=2, a=8).p == 3
```

Install the wheel from dist with uv in a separate environment for standalone use. The runtime uses only Python's standard library. Browser modules need no package installation.

## Project map

The [original draft](PROJECTS.md) and [engineering brief](REPO.md) are preserved. See the [maintainer handoff](docs/PROJECTS.md) for architecture, decisions and limitations, the [registry](research/registry.json) for review state and [benchmarks](benchmarks/README.md) for measurements. [Contributions](CONTRIBUTING.md) are welcome. Licensing proposals await owner confirmation.

## Deployment and recovery

GitHub Pages uses Actions. A verified push to main deploys book/_book. Pull requests run checks without deployment. An owner-authorised version tag matching pyproject.toml generates a downloadable workflow artifact containing the HTML archive, PDF, wheel, source distribution, notes and version metadata. No registry publication or public release is automated. To undo a change, use `git revert <commit>`, run the checks and push the reviewed revert to main.
