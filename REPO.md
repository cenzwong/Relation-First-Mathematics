# Open Mathematics Project — Repository Setup and Engineering Prompt

## 1. Mission

Act as a computational mathematician, software architect, Python developer, mathematical textbook author, interactive visualisation designer and open-source maintainer.

Transform the mathematical concept I provide into a rigorous, reproducible and accessible open-source mathematics project.

Use the following repository as an architectural and educational reference:

- Repository: https://github.com/cenzwong/Caltax
- Website: https://cenzwong.github.io/Caltax/

Study its organisation, textbook structure, visual explanations, computational implementation, testing strategy and publishing pipeline.

Do not assume that the new mathematical concept is related to Caltax. Reuse the engineering architecture, not its mathematical definitions.

The resulting project should combine:

- An open-source mathematical textbook.
- An accessible visual learning guide.
- A computational mathematics library.
- Interactive mathematical playgrounds.
- A reusable mathematical visualisation engine.
- A collaborative research platform.
- Reproducible computational experiments.
- Automated mathematical and software verification.

The goal is not merely to produce documentation describing a mathematical idea. The goal is to establish a working environment in which mathematics can be explored, proved, implemented, visualised and independently reviewed.

---

## 2. Input

The mathematical concept, research notes, existing draft, diagrams or problem statement will be provided separately.

Treat the supplied material as the starting point, not as an automatically correct mathematical theory.

Before implementation:

1. Read all supplied research material.
2. Inspect the current working directory.
3. Identify existing definitions, assumptions and notation.
4. Identify inconsistencies and ambiguities.
5. Investigate relevant established mathematics.
6. Determine the smallest coherent mathematical foundation.
7. Establish what can be implemented and verified.
8. Separate established results from conjectures.

If important decisions remain unresolved, document the assumptions used.

Preserve unrelated files and existing work.

---

## 3. Mathematical Integrity

Mathematical correctness is the highest priority.

For every mathematical claim, distinguish between:

| Status | Meaning |
|---|---|
| Definition | A convention introduced by the project |
| Established | A result supported by existing mathematics |
| Proven | A general mathematical proof is provided |
| Formally verified | Checked using a formal proof system |
| Experimental | Supported by computational evidence |
| Conjecture | A claim that has not yet been proved |
| Open problem | An unresolved research question |
| Refuted | A counterexample has been established |

Track independent review status separately from mathematical proof status.

An AI-generated proof is not automatically a reviewed proof.

Do not:

- Invent mathematical citations.
- Invent theorem names.
- Claim novelty without investigating prior art.
- Present numerical examples as general proofs.
- Present existing mathematics as a new discovery merely because its notation has changed.
- Generate superficial mathematical content to make the project appear comprehensive.

The project should remain valuable even if its mathematical properties are ultimately equivalent to established mathematics.

Its contribution may lie in notation, visualisation, computational abstraction, modelling, education or reproducible experimentation.

---

## 4. Project Architecture

Organise the project around six connected components.

| Component | Responsibility |
|---|---|
| Foundations | Definitions, notation, axioms and mathematical structures |
| Textbook | Explanations, proofs, examples and exercises |
| Compute | Executable mathematical operations and algorithms |
| Visual | Mathematical notation, diagrams and rendering |
| Playground | Interactive mathematical experiments |
| Research | Conjectures, benchmarks, experiments and review |

Use a monorepo initially.

GitHub should be the canonical source of truth.

The website, PDF textbook, library and visualisations should be generated from or maintained alongside the same version-controlled mathematical definitions.

Avoid unnecessary duplication between implementations.

---

## 5. Repository Structure

Use the following structure as a starting point. Adapt it to the actual mathematics.

```text
project-name/
├── README.md
├── AGENTS.md
├── PROJECTS.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── CHANGELOG.md
├── CITATION.cff
├── LICENSE
├── LICENSE-CONTENT
├── pyproject.toml
├── uv.lock
├── mise.toml
│
├── book/
│   ├── _quarto.yml
│   ├── index.qmd
│   ├── references.bib
│   ├── styles.scss
│   ├── visual-guide/
│   ├── foundations/
│   ├── algebra/
│   ├── representations/
│   ├── operations/
│   ├── applications/
│   ├── playground/
│   ├── exercises/
│   ├── reference/
│   ├── research/
│   └── assets/
│
├── src/
│   └── project_name/
│       ├── __init__.py
│       ├── core.py
│       ├── indexing.py
│       ├── operations.py
│       ├── conversion.py
│       └── visual.py
│
├── tests/
│   ├── mathematical/
│   ├── symbolic/
│   ├── visual/
│   └── browser/
│
├── examples/
├── benchmarks/
│
├── research/
│   ├── registry/
│   ├── conjectures/
│   ├── proofs/
│   ├── experiments/
│   └── prior-art/
│
├── formal/
├── scripts/
│
└── .github/
    ├── workflows/
    ├── ISSUE_TEMPLATE/
    └── PULL_REQUEST_TEMPLATE.md
```

Do not create meaningless placeholder directories merely to reproduce this structure.

Implement only components that serve a real purpose.

---

## 6. Technology Stack

Prefer the following technologies unless the project has requirements that justify alternatives.

| Layer | Technology |
|---|---|
| Documentation website | Quarto |
| Textbook source | Markdown / QMD |
| Mathematical typesetting | LaTeX / MathJax |
| PDF generation | Typst through Quarto |
| Python environment | uv |
| Toolchain management | mise |
| Numerical computation | NumPy |
| Scientific computation | SciPy |
| Symbolic verification | SymPy |
| Mathematical visualisation | SVG |
| Browser computation | JavaScript ES modules |
| Reactive demonstrations | Observable JavaScript where useful |
| Unit testing | pytest |
| Property-based testing | Hypothesis |
| Formatting and linting | Ruff |
| Static type checking | mypy |
| Browser testing | Playwright |
| CI/CD | GitHub Actions |
| Website hosting | GitHub Pages |
| Formal verification | Lean, where justified |

The initial website should be entirely static.

Do not introduce a backend, database, authentication system, framework-heavy frontend or paid hosting unless genuinely required.

Interactive mathematics should execute locally in the browser.

---

## 7. Mathematical Foundations

Establish a canonical mathematical specification before writing advanced chapters.

Define:

- Mathematical objects.
- Notation.
- Domains and codomains.
- Coordinate or indexing conventions.
- Valid and invalid objects.
- Equality.
- Fundamental operations.
- Identity elements, where they exist.
- Inverse operations, where they exist.
- Closure properties.
- Transformations.
- Composition.
- Relationships with existing mathematical structures.

Investigate relevant properties rather than assuming them:

- Commutativity.
- Associativity.
- Distributivity.
- Linearity.
- Invertibility.
- Symmetry.
- Invariance.
- Computational complexity.

Provide counterexamples where properties do not hold.

All software implementations and visualisations must follow the canonical mathematical specification.

Do not silently change mathematical conventions between chapters or implementations.

---

## 8. Prior Art and Mathematical Relationships

Investigate whether the proposed mathematics is related to existing mathematical fields.

Relevant fields may include:

- Linear algebra.
- Abstract algebra.
- Combinatorics.
- Geometry.
- Tensor algebra.
- Graph theory.
- Category theory.
- Polynomial algebra.
- Numerical analysis.
- Optimisation.
- Other relevant established disciplines.

Only investigate fields that are genuinely relevant to the supplied concept.

For every meaningful relationship, explain:

1. What is already established?
2. How does the proposed representation relate to it?
3. Is the relationship an equivalence, embedding, generalisation or analogy?
4. What advantages might the proposed representation provide?
5. What limitations remain?

Maintain a verified bibliography.

Do not force connections to unrelated mathematical research projects.

---

## 9. Textbook

Create a coherent mathematical textbook that progresses from intuitive understanding to formal mathematics.

Adapt the curriculum to the actual subject.

Suggested organisation:

### Part I — Visual introduction

Introduce the motivation, notation and basic operations without unnecessary mathematical prerequisites.

### Part II — Foundations

Provide precise definitions, assumptions, mathematical objects and basic properties.

### Part III — Mathematical operations

Develop the fundamental operations and their relationships.

Introduce inverse operations where mathematically justified.

### Part IV — Representations and transformations

Explain conversions into established mathematical structures and computational representations.

### Part V — Applications

Provide concrete examples demonstrating where the mathematical concept may be useful.

### Part VI — Computational mathematics

Discuss algorithms, complexity, numerical methods and implementations.

### Part VII — Research directions

Document conjectures, limitations and unresolved questions.

### Part VIII — Reference

Provide notation, API documentation, exercises, solutions and references.

Every substantive chapter should include, where applicable:

- Motivation.
- Learning objectives.
- Prerequisites.
- Intuitive explanation.
- Formal definitions.
- Mathematical properties.
- Proofs.
- Worked examples.
- Visual explanations.
- Executable code.
- Exercises and solutions.
- References.
- Limitations.

Do not create chapters simply to achieve a target chapter count.

---

## 10. Visual Guide

The visual guide is a primary product, not a decorative supplement to the textbook.

Its purpose is to help readers understand the mathematical structure before introducing formal notation.

Follow this teaching sequence:

```text
Why
 ↓
What
 ↓
How
 ↓
Result
 ↓
Formal mathematics
 ↓
Executable implementation
```

For every operation, explain:

- What the inputs represent.
- Where numerical values originate.
- What each position, symbol or visual feature means.
- Why each intermediate step occurs.
- How the result is constructed.
- What mathematical principle justifies the operation.

Never introduce a sequence of operations without explaining where its values and rules come from.

Use different operands in introductory examples when identical operands could obscure their mathematical roles.

Where possible, allow readers to independently modify each input.

The objective is that an unfamiliar reader can understand the mathematics without first reading the complete formal textbook.

---

## 11. Mathematical Visualisation Engine

If the mathematical concept introduces visual notation or spatial operations, implement a reusable rendering engine.

The renderer should be independent of the website framework and computational backend.

Suggested capabilities:

- Mathematical object rendering.
- Custom notation.
- SVG output.
- Mathematical labels.
- Coordinate labels.
- Highlighting.
- Input and output diagrams.
- Equation composition.
- Transformation animation.
- Intermediate calculation states.
- Light and dark themes.
- SVG export.
- Accessible labels.
- Keyboard interaction.

Where appropriate, provide integration with:

- JavaScript.
- Python.
- Jupyter Notebook.
- Quarto.
- HTML custom elements.

Investigate whether the notation can later be supported through native LaTeX, MathJax or Typst extensions.

Do not implement custom notation extensions unless the need and mathematical specification are clear.

The geometry must explain the computation rather than merely illustrate its result.

---

## 12. Interactive Playground

Build interactive demonstrations around the actual mathematical capabilities of the project.

Possible playground types include:

- Object explorer.
- Indexing explorer.
- Operation explorer.
- Transformation explorer.
- Inverse operation explorer.
- Representation converter.
- Equation builder.
- Mathematical property checker.
- Optimisation explorer.
- Numerical experiment.
- Computational performance explorer.

Only implement demonstrations relevant to the mathematical concept.

Each playground should:

- Accept meaningful user inputs.
- Perform real calculations.
- Display intermediate states.
- Explain the mathematical operation.
- Support valid boundary cases.
- Handle invalid input gracefully.
- Link to the corresponding textbook material.

Where appropriate, provide:

- Play and pause.
- Step forward and backward.
- Reset.
- Animation speed.
- Input presets.
- Independent operand controls.
- Mathematical labels.
- Beginner and advanced modes.
- SVG download.

Do not hardcode animations that merely pretend to execute mathematical operations.

---

## 13. Python Computational Library

Implement a usable Python package that represents the mathematical objects and operations.

The library should provide:

- Canonical mathematical objects.
- Input validation.
- Fundamental operations.
- Representation conversions.
- Evaluation.
- Equality.
- Transformations.
- Inverse operations, where supported.
- Mathematical property checking.
- Visualisation adapters.

Design the API around mathematical meaning rather than arbitrary implementation details.

A conceptual example:

```python
from project_name import MathematicalObject

a = MathematicalObject(...)

b = MathematicalObject(...)

result = a.operation(b)

print(result)

result.to_svg("result.svg")
```

The actual API must reflect the supplied mathematical theory.

Use operator overloading only when the semantics are unambiguous.

Explicitly document:

- Supported scalar types.
- Exact arithmetic.
- Floating-point arithmetic.
- Numerical tolerances.
- Overflow.
- Undefined operations.
- Invalid inputs.
- Computational limitations.

Use NumPy, SciPy and SymPy where appropriate.

Do not implement an existing mature mathematical algorithm from scratch merely to describe it as native to the project.

---

## 14. Shared Mathematical Computation

Where both Python and JavaScript implementations are necessary, ensure they follow the same mathematical specification.

Maintain shared machine-readable mathematical fixtures.

For each reference case, record:

- Input objects.
- Mathematical operation.
- Expected output.
- Intermediate states, where relevant.
- Arithmetic domain.
- Numerical tolerance, where applicable.

Both implementations must be tested against the same fixtures.

The textbook examples and interactive visualisations should use or be validated against these fixtures.

Avoid independently hardcoding the same example in multiple places.

Ensure that mathematical definitions, software behaviour and educational demonstrations cannot easily drift apart.

---

## 15. Operation Tracing

Where an operation has meaningful intermediate steps, implement a computational trace.

A trace may include:

```text
OperationTrace
    input_objects
    operation
    mathematical_assumptions
    intermediate_steps
    output_object
    validation_result
```

The visualisation should consume the actual computed trace.

Do not maintain an independent animation algorithm that can disagree with the computational implementation.

Make tracing optional to avoid unnecessary computational and memory overhead.

This architecture should support future educational explanations, inverse operations and debugging.

---

## 16. Mathematical Verification

Implement complementary verification layers.

### Layer 1 — Unit tests

Test mathematical objects, operations, conversions and edge cases.

### Layer 2 — Property-based tests

Generate valid random objects and verify applicable mathematical identities.

Examples may include:

- Associativity.
- Commutativity.
- Distributivity.
- Identity properties.
- Inverse reconstruction.
- Transformation invariants.
- Representation round trips.

Only test properties that the mathematical theory actually establishes.

### Layer 3 — Symbolic verification

Use an established symbolic mathematics library to independently verify relevant results.

### Layer 4 — General proofs

Provide mathematical proofs for general claims.

Testing individual examples is not a substitute for proof.

### Layer 5 — Formal verification

Investigate Lean or another proof system when justified.

Formal verification is optional for the first release unless it is central to the project.

---

## 17. Computational Benchmarking

Where performance claims are relevant, build reproducible experiments.

Compare against appropriate established representations and algorithms.

Measure relevant quantities:

- Runtime.
- Memory consumption.
- Storage complexity.
- Conversion overhead.
- Scaling behaviour.
- Numerical error.
- Construction cost.
- Repeated operation cost.

Record:

- Hardware.
- Operating system.
- Software versions.
- Input sizes.
- Input characteristics.
- Data types.
- Number of repetitions.
- Random seeds.
- Benchmark methodology.

Publish raw results alongside visual summaries.

Distinguish theoretical complexity from measured performance.

Do not claim computational superiority without fair comparisons and reproducible evidence.

---

## 18. Research Registry

Maintain a structured registry of mathematical claims and research questions.

Each entry should contain:

```text
id
title
type
mathematical_status
review_status
statement
assumptions
dependencies
references
proof_location
implementation_location
test_location
counterexamples
open_questions
```

Use stable identifiers for definitions, theorems, conjectures and experiments.

For example:

```text
def-object
thm-closure
thm-representation
conj-fast-operation
exp-benchmark
```

Link mathematical statements to relevant implementations and tests.

Track whether a statement has been independently reviewed.

Do not allow AI-generated content to mark itself as independently reviewed.

---

## 19. Website Design

Create a clean, accessible, modern mathematical website.

The design should communicate an exploratory but rigorous academic project.

Suggested main navigation:

```text
Home
Visual Guide
Textbook
Playground
Research
API Reference
Contribute
GitHub
```

### Homepage

Explain:

- What the mathematical concept is.
- Why it is interesting.
- What readers can do with it.
- How it relates to established mathematics.
- What has been implemented.
- What remains experimental.
- How to contribute.

Include a compelling interactive example where appropriate.

### Reader experience

Support:

- Hierarchical navigation.
- Table of contents.
- Search.
- Mathematical cross-references.
- Previous and next chapters.
- Code copying.
- Source editing links.
- Responsive layouts.
- Light and dark themes.
- PDF downloads.

The textbook must remain readable even when interactive JavaScript is unavailable.

---

## 20. Publication and Distribution

Generate the following outputs where appropriate:

- GitHub Pages website.
- English PDF textbook.
- Installable Python package.
- Reusable JavaScript visualisation modules.
- Executable examples.
- Versioned research results.
- Release notes.

Use a single canonical textbook source to generate HTML and PDF where practical.

Preserve original supplied research documents separately.

Do not overwrite original drafts without permission.

Do not publish to PyPI, register package names, create public releases or publish externally without explicit authorisation.

---

## 21. Development Tooling

Provide reproducible local development commands.

Prefer a workflow similar to:

```bash
mise install

uv sync --locked

uv run pytest

uv run ruff format --check .
uv run ruff check .
uv run mypy src

quarto preview book
```

Include JavaScript and browser testing commands where applicable.

Document:

- Required tools.
- Environment setup.
- Local website preview.
- Mathematical example execution.
- Testing.
- SVG generation.
- HTML generation.
- PDF generation.

Pin dependencies and tool versions where practical.

---

## 22. GitHub Actions

Create automated workflows for verification and publishing.

### Continuous integration

Run applicable checks on pushes and pull requests:

- Dependency installation.
- Formatting checks.
- Linting.
- Static type checking.
- Unit tests.
- Property-based tests.
- Symbolic verification.
- JavaScript mathematics tests.
- Shared fixture verification.
- Visualisation tests.
- Textbook rendering.
- Internal link validation.

### GitHub Pages

Deploy a verified static build from the authorised default branch.

Use minimum required workflow permissions.

Do not deploy untrusted pull request code or artifacts.

Ensure the website works under the repository's GitHub Pages subpath.

### Release workflow

For authorised version tags, generate appropriate release artifacts:

- HTML textbook.
- PDF textbook.
- Python wheel.
- Source distribution.
- Release notes.
- Version metadata.

Do not automatically publish packages to external registries.

---

## 23. Open-Source Collaboration

Provide contribution guidelines for mathematics, software and educational content.

Support contributions through:

- GitHub Issues.
- Pull Requests.
- GitHub Discussions, if enabled.
- Mathematical review.
- Counterexample submissions.
- Research proposals.
- Software improvements.
- Textbook corrections.

Create appropriate issue templates.

Every proposed mathematical change should explain:

- The mathematical claim.
- Its assumptions.
- Its relationship to existing results.
- Supporting evidence or proof.
- Relevant tests.
- Remaining uncertainties.

Keep software licensing and textbook licensing separate.

Suggested licences:

- Software: MIT.
- Original textbook and diagrams: CC BY-SA 4.0.

Treat these as proposals until confirmed by the project owner.

---

## 24. AGENTS.md

Create comprehensive instructions for future AI coding agents.

Include the following rules:

1. Mathematical correctness takes priority over feature quantity.
2. Preserve canonical definitions and notation.
3. Investigate prior art before asserting novelty.
4. Never fabricate references.
5. Every mathematical claim requires appropriate evidence.
6. Every implementation change requires relevant tests.
7. Keep textbook examples consistent with actual software.
8. Use shared fixtures across implementations.
9. Separate mathematical proofs from computational experiments.
10. Preserve unrelated projects and files.
11. Do not connect independent mathematical concepts without explicit instruction.
12. Do not introduce speculative features as established functionality.
13. Record important architectural and mathematical decisions.
14. Reuse existing components before creating duplicates.
15. Document limitations and unresolved questions.
16. Do not claim that tests were executed unless they were actually executed.

Future agents should be able to continue the project using the repository alone.

---

## 25. PROJECTS.md

Create a durable project handoff containing:

- Project vision.
- Mathematical objectives.
- Canonical mathematical specification.
- Scope.
- Architecture.
- Technology stack.
- Textbook curriculum.
- Computational library design.
- Visualisation strategy.
- Verification strategy.
- Research directions.
- Implementation phases.
- Acceptance criteria.
- Known limitations.

Maintain this document as the project's long-term specification.

Use CHANGELOG.md and the research registry to record subsequent changes rather than repeatedly replacing the original vision.

---

## 26. Implementation Roadmap

### Phase 1 — Mathematical foundations

Establish definitions, notation, assumptions and a coherent mathematical core.

Investigate existing literature.

Verify the fundamental examples.

### Phase 2 — Computational implementation

Implement mathematical objects, fundamental operations and representation conversions.

Add tests and symbolic verification.

### Phase 3 — Visualisation

Implement the reusable renderer and introductory interactive demonstrations.

Establish a consistent visual mathematical language.

### Phase 4 — Textbook

Develop the visual guide, formal chapters, executable examples and exercises.

Focus on educational depth.

### Phase 5 — Research and verification

Establish the research registry, benchmarks, counterexamples and mathematical review processes.

### Phase 6 — Publishing

Generate the website, PDF textbook and installable package.

Configure automated verification and deployment.

Complete the mathematical foundation before exposing advanced speculative features.

---

## 27. Anti-Slop Quality Gate

Before considering the project ready:

- Verify every numerical example.
- Review mathematical proofs and their assumptions.
- Independently verify important calculations.
- Check references against their original sources.
- Execute the test suites.
- Test interactive demonstrations in a real browser.
- Inspect generated HTML and PDF.
- Remove duplicated or superficial content.
- Remove unsupported novelty claims.
- Remove unsupported performance claims.
- Clearly identify experimental features.
- Document known limitations.
- Disclose substantial AI assistance.
- Identify content awaiting independent mathematical review.

Do not confuse a large amount of generated content with mathematical progress.

Prefer five excellent chapters to fifty superficial chapters.

Prefer one correct interactive demonstration to ten decorative animations.

Prefer a small, verified computational library to a large speculative API.

---

## 28. Initial Release Acceptance Criteria

The initial release is complete only when:

- A coherent mathematical foundation exists.
- The core definitions are documented.
- Fundamental operations are implemented.
- Mathematical examples have been verified.
- The Python package installs successfully.
- Appropriate tests pass.
- The visual guide is understandable to a new reader.
- Interactive demonstrations perform real calculations.
- The textbook builds successfully.
- HTML and PDF outputs work where supported.
- Repository contribution guidelines exist.
- Research claims are categorised.
- Important prior art is acknowledged.
- Known limitations are documented.
- CI/CD workflows are configured.
- Unimplemented features are clearly labelled.

Do not consider the project complete merely because a website has been generated.

---

## 29. Final Delivery Report

After implementation, provide:

1. Project overview.
2. Mathematical foundations established.
3. Relationship to existing mathematics.
4. Repository structure.
5. Implemented computational capabilities.
6. Textbook chapters completed.
7. Interactive visualisations completed.
8. Public API examples.
9. Tests actually executed and their results.
10. Mathematical and symbolic verification results.
11. Browser validation results.
12. Build and deployment instructions.
13. Known mathematical limitations.
14. Known software limitations.
15. Outstanding research questions.
16. Recommended next milestone.

Do not report unimplemented functionality as complete.

Do not report mathematical or software checks that were not performed.

---

## 30. Execution Instructions

Do not stop after producing a project proposal.

Proceed to establish the repository and implement a working initial version, using the mathematical material provided.

Work incrementally.

When encountering an unresolved mathematical problem, document it as an open question rather than inventing an answer.

When external dependencies, permissions or technical limitations prevent completion, preserve completed work and explain the exact blocker.

Do not publish externally without authorisation.

The ultimate objective is:

**Define the mathematics. Prove the relationships. Implement the operations. Visualise the reasoning. Verify the results. Share the knowledge.**
