# Repository guidance

Read README, docs/PROJECTS.md, book/foundations.qmd and research/registry.json. The original PROJECTS.md and REPO.md are source material. Preserve them and unrelated work.

- Prioritise correctness over feature count. Keep notation, equality, positivity and inverse restrictions consistent. State assumptions, proof or evidence, limitations and open questions for every claim. Separate experiments from proofs and independent review. Investigate prior art before claiming novelty. Never fabricate references or present speculation as established.
- Keep unrelated concepts independent unless the owner explicitly requests a connection. Reuse existing renderers, numerical routines and shared book/assets/cases.json fixtures. Update tests for every implementation change. Check that examples execute and match both implementations where applicable.
- Use the pinned mise tools and uv lock. Run bash scripts/check.sh in mise, inspect the relevant rendered diagrams and PDF, and report only checks actually executed. Include failures. Record important mathematical and architectural decisions in CHANGELOG.md and the registry.
- Leave publication, licence changes and version tags within the owner's authorisation. These instructions grant no machine privileges.
