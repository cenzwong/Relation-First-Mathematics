# Relation-First Mathematics
## Triangle Relations and Arrow Algebra

*An experimental approach to mathematical notation, calculation and education.*

---

## 1. Introduction

Mathematics is traditionally introduced through individual operations: addition, subtraction, multiplication, division, exponentiation, roots and logarithms.

However, many of these apparently different operations describe the same underlying mathematical relationship.

Consider:

\[
2^3=8,\qquad \sqrt[3]{8}=2,\qquad \log_2 8=3
\]

These are three ways of expressing one relationship between the numbers 2, 3 and 8.

What if mathematics were introduced through relationships first, rather than individual operations?

**Relation-First Mathematics** explores an alternative approach in which mathematical relationships become the fundamental objects of calculation.

Its objectives are to:

- Unify related mathematical operations.
- Reduce the number of independent rules students need to memorise.
- Make inverse operations structurally visible.
- Simplify calculations through reusable manipulation rules.
- Encourage students to discover mathematical identities themselves.

The intention is not to replace existing mathematics, but to investigate whether a different representation can make it easier to understand and manipulate.

---

## 2. Historical Background and Inspiration

The idea that powers, roots and logarithms should share a unified notation predates this project.

### 2.1 Mathematics Stack Exchange — 2011–2012

In March 2011, a discussion titled [Alternative notation for exponents, logs and roots?](https://math.stackexchange.com/questions/30046/alternative-notation-for-exponents-logs-and-roots) raised the problem of representing three closely related mathematical operations with visually unrelated symbols.

A notable answer published in July 2012 proposed placing the three quantities around a triangle.

A missing vertex would indicate the quantity to be calculated.

The discussion also explored nested triangles, inverse identities and logarithmic composition.

This establishes an important precedent for treating exponentiation as a three-way relationship rather than three unrelated operations.

### 2.2 Bill Shillito — A Radical New Look for Logarithms, 2015

In [A Radical New Look for Logarithms](https://www.solidangl.es/post/a-radical-new-look-for-logarithms), published on 24 April 2015, Bill Shillito proposed representing logarithms using a reflected radical symbol.

The proposed notation visually connects roots and logarithms while distinguishing which part of an exponential relationship is unknown.

The article argues that conventional mathematical symbols may be correct while still being unnecessarily difficult for beginners to interpret.

It also suggests that alternative notation could coexist with established mathematical notation rather than necessarily replacing it.

This is an important educational principle for Relation-First Mathematics.

### 2.3 Grant Sanderson — Triangle of Power, 2016

In the 2016 video [Triangle of Power](https://www.youtube.com/watch?v=sULa9Lc4pck), Grant Sanderson of 3Blue1Brown popularised the triangular representation of powers, roots and logarithms.

The presentation demonstrates how alternative notation can make underlying relationships and mathematical patterns easier to notice.

It also explores nested relationships and operations between triangles, including harmonic addition.

The corresponding lesson is available on the [3Blue1Brown website](https://www.3blue1brown.com/lessons/triangle-of-power/).

### 2.4 Lê Nguyên Hoang — Science4All

In [The Triangle of Power](https://www.science4all.org/article/the-triangle-of-power/), Lê Nguyên Hoang develops the mathematical foundations of the triangular notation.

The article investigates its definition for different classes of exponents and derives mathematical identities using the triangle itself.

Particularly relevant ideas include:

- Defining exponential relationships recursively.
- Reflecting relationships.
- Composing exponential relationships.
- Deriving familiar identities within an alternative notation.

This work demonstrates that the triangle can be explored as more than a mnemonic diagram.

### 2.5 The direction explored in this book

Building on these earlier ideas, Relation-First Mathematics investigates:

1. Extending the relational representation to addition and multiplication.
2. Using a linear arrow notation for practical calculation.
3. Establishing reusable relationship manipulation rules.
4. Investigating how vertex swaps can be expressed using existing relations.
5. Simplifying long calculation paths before evaluating them.
6. Exploring educational benefits through comparison with conventional algebra.

The individual mathematical identities discussed in this book are largely established results. The proposed contribution is their organisation into a unified notation and manipulation system.

The originality and educational effectiveness of this particular organisation remain open questions.

---

## 3. Three Fundamental Relations

A triangle represents a relationship between three quantities.

```text
          p
         / \
        / R \
       /_____\
      b       a
```

The three introductory relation families are A, M and E.

| Relation | Name | Definition |
|---|---|---|
| A | Additive | a = b + p |
| M | Multiplicative | a = bp |
| E | Exponential | a = bᵖ |

Each relation may be resolved in different directions.

| Relation | Find a | Find b | Find p |
|---|---|---|---|
| A | b + p | a − p | a − b |
| M | bp | a/p | a/b |
| E | bᵖ | a^(1/p) | log_b(a) |

These formulas require appropriate domains and non-zero conditions.

The E relation initially uses positive real bases, allowing real powers to be defined consistently. Resolving its parameter uniquely additionally requires the base to differ from 1.

The important conceptual change is that seven familiar operations can be organised into three relationships.

**An operation is a direction in which a relationship is resolved.**

---

## 4. Arrow Notation

Triangles are useful for discovering relationships, but drawing them repeatedly can be inconvenient.

A more compact representation is:

\[
b\xrightarrow[R]{p}a
\]

The parameter appears above the arrow, while the relation type appears below it.

Examples:

\[
2\xrightarrow[A]{3}5
\]

\[
2\xrightarrow[M]{3}6
\]

\[
2\xrightarrow[E]{3}8
\]

An arrow represents the whole relationship, not merely an instruction to calculate from left to right.

For example:

\[
2\xrightarrow[E]{?}512
\]

asks for the missing parameter.

The answer is 9.

No additional exponential relation or operator is required.

### 4.1 Sequential arrows

The expression

\[
y=(2(x+3))^4+5
\]

may be written as:

\[
x\xrightarrow[A]{3}
\xrightarrow[M]{2}
\xrightarrow[E]{4}
\xrightarrow[A]{5}y
\]

The calculation order becomes explicit.

For compact handwritten work:

\[
x\mid A_3M_2E_4A_5\mid y
\]

All arrows are composed from left to right.

### 4.2 Nested arrows

A parameter may itself be produced by another relationship.

For example:

\[
2^{3x+1}=128
\]

can be represented by:

\[
x\xrightarrow[M]{3}\xrightarrow[A]{1}p
\]

\[
2\xrightarrow[E]{p}128
\]

The E relation can be resolved first, giving p = 7. The remaining path can then be reversed.

Not every relationship needs to be forced into a single horizontal chain.

---

## 5. Fundamental Manipulation Rules

The notation becomes practically useful when whole relationships can be manipulated.

### 5.1 Resolve

Choose a missing position and determine its value.

\[
2\xrightarrow[E]{?}64
\]

The missing parameter is 6.

### 5.2 Flip

Exchange the starting and resulting values, adjusting the parameter accordingly.

| Relation | Original | Flipped |
|---|---|---|
| A | p | −p |
| M | p | 1/p |
| E | p | 1/p |

For example:

\[
2\xrightarrow[E]{3}8
\]

becomes:

\[
8\xrightarrow[E]{1/3}2
\]

Flip requires a reversible transformation on the selected domain.

### 5.3 Connect

Connect relationships that share an intermediate value.

\[
x\xrightarrow[A]{3}u
\]

\[
u\xrightarrow[M]{2}y
\]

becomes:

\[
x\xrightarrow[A]{3}\xrightarrow[M]{2}y
\]

### 5.4 Merge

Combine consecutive arrows of the same family.

\[
A_pA_q=A_{p+q}
\]

\[
M_pM_q=M_{pq}
\]

\[
E_pE_q=E_{pq}
\]

### 5.5 Split

Reverse the Merge operation.

\[
A_8\rightarrow A_3A_5
\]

\[
M_{12}\rightarrow M_3M_4
\]

\[
E_{12}\rightarrow E_3E_4
\]

Splitting may expose opportunities for further simplification.

### 5.6 Cancel

Remove an arrow followed by its inverse.

\[
A_pA_{-p}=I
\]

\[
M_pM_{1/p}=I
\]

\[
E_pE_{1/p}=I
\]

Here, I denotes the identity transformation.

### 5.7 Cross

Exchange adjacent arrows of different types while adjusting their parameters.

\[
A_pM_q=M_qA_{pq}
\]

\[
M_pE_q=E_qM_{p^q}
\]

For example:

\[
A_3M_2\rightarrow M_2A_6
\]

\[
M_3E_2\rightarrow E_2M_9
\]

### 5.8 Reverse

Reverse the order of an entire path and invert each arrow.

\[
A_3M_2E_4A_5
\]

becomes:

\[
A_{-5}E_{1/4}M_{1/2}A_{-3}
\]

This provides a mechanical procedure for inverting reversible calculation paths.

### 5.9 Operation reference

| Manipulation | Purpose |
|---|---|
| Resolve | Determine a missing value |
| Flip | Reverse one relationship |
| Connect | Join relationships |
| Merge | Combine consecutive arrows |
| Split | Decompose an arrow |
| Cancel | Remove inverse transformations |
| Cross | Reorder compatible transformations |
| Reverse | Invert an entire path |
| Swap | Exchange compatible triangle vertices |

More elaborate operations should preferably be derived from these rules rather than introduced independently.

---

## 6. Mixed Arrow Reduction Table

The row represents the first arrow and the column represents the second.

| First / Second | A_q | M_q | E_q |
|---|---|---|---|
| A_p | A_(p+q) | M_q A_(pq) | — |
| M_p | A_(q/p) M_p | M_(pq) | E_q M_(p^q) |
| E_p | — | M_(q^(1/p)) E_p | E_(pq) |

A dash indicates that a general, simple two-arrow exchange rule is not provided by this system.

The crossing rules reveal a useful memory pattern:

- When A crosses M, its parameter is multiplied.
- When M crosses E, its parameter is exponentiated.

The higher operation acts on the parameter of the lower operation.

This pattern applies to these particular pairs. It is not assumed to hold universally.

All rewrites must preserve the original expression's domain.

---

## 7. Vertex Swapping Without New Operators

The triangular representation suggests investigating what happens when its vertices exchange positions.

However, creating an independent operator for every orientation would undermine the objective of unification.

### 7.1 Additive relation

Addition is commutative, so exchanging the input and parameter preserves the operation.

\[
A^b=A
\]

Exchanging the result and parameter produces:

\[
x\mapsto p-x
\]

This can already be expressed using existing arrows:

\[
\boxed{A^a_p=M_{-1}A_p}
\]

For example:

\[
2\xrightarrow[M]{-1}-2
\xrightarrow[A]{5}3
\]

### 7.2 Multiplicative relation

Multiplication is also commutative.

\[
M^b=M
\]

Exchanging the result and parameter produces:

\[
x\mapsto\frac px
\]

This can be decomposed as:

\[
\boxed{M^a_p=E_{-1}M_p}
\]

For example:

\[
2\xrightarrow[E]{-1}\frac12
\xrightarrow[M]{6}3
\]

### 7.3 A structural pattern

The additive swap uses multiplication.

The multiplicative swap uses exponentiation.

\[
A^a_p=M_{-1}A_p
\]

\[
M^a_p=E_{-1}M_p
\]

Neither requires a new fundamental relation.

### 7.4 Preserving E

Exponentiation is not commutative.

\[
b^p\neq p^b
\]

in general.

Its alternative orientations do not have the same straightforward decompositions.

The introductory system therefore preserves the original E relationship rather than introducing Eᵃ and Eᵇ as additional primitive operators.

Any missing vertex can still be resolved.

This is a design decision favouring simplicity over complete symmetry.

---

## 8. Solving Equations by Reversing Paths

Consider:

\[
(3(x+2))^2+7=88
\]

Represent it as:

\[
x\xrightarrow[A]{2}
\xrightarrow[M]{3}
\xrightarrow[E]{2}
\xrightarrow[A]{7}88
\]

Reverse the path:

\[
88\xrightarrow[A]{-7}
\xrightarrow[E]{1/2}
\xrightarrow[M]{1/3}
\xrightarrow[A]{-2}x
\]

Calculate:

\[
88\rightarrow81\rightarrow9\rightarrow3\rightarrow1
\]

Therefore:

\[
x=1
\]

on the positive square-root branch.

The unrestricted real equation also permits a negative intermediate root:

\[
88\rightarrow81\rightarrow-9\rightarrow-3\rightarrow-5
\]

The complete real solution set is:

\[
\boxed{x\in\{-5,1\}}
\]

The structure supplies the solving order. However, non-injective operations require branching rather than a single inverse value.

---

## 9. Simplifying Before Calculating

Consider:

\[
\frac{(3(x+2)-6)^2}{9}
\]

The arrow path is:

\[
A_2M_3A_{-6}E_2M_{1/9}
\]

Cross A₂ through M₃:

\[
M_3A_6A_{-6}E_2M_{1/9}
\]

Cancel:

\[
M_3E_2M_{1/9}
\]

Cross M₃ through E₂:

\[
E_2M_9M_{1/9}
\]

Cancel:

\[
\boxed{E_2}
\]

The original expression becomes:

\[
\boxed{x^2}
\]

Five transformations have been reduced to one without expanding the squared expression.

The procedure is:

**Cross → Cancel → Cross → Cancel**

Traditional algebra can achieve the same result. The proposed advantage is that the arrow method makes the local rewriting process explicit and reusable.

---

## 10. Deriving Logarithmic Relationships

Consider:

\[
\log_{2^3}(2^{12})
\]

Represent the logarithm as an exponential relationship with a missing parameter:

\[
2^3\xrightarrow[E]{?}2^{12}
\]

Expand the two endpoints:

\[
2\xrightarrow[E]{3}2^3
\]

\[
2\xrightarrow[E]{12}2^{12}
\]

Connect the shared values:

```text
                 E₁₂
      ┌──────────────────────┐
      │                      ▼
      2 ── E₃ ──▶ 2³ ── E? ──▶ 2¹²
```

The two routes have the same starting and resulting values.

The sequential E Merge rule gives:

\[
3p=12
\]

This is an M relation:

\[
3\xrightarrow[M]{?}12
\]

Therefore:

\[
\boxed{p=4}
\]

An exponential relationship problem has been reduced to a multiplication problem.

### 10.1 Linear-path method

Alternatively, flip the first known arrow:

\[
2^3\xrightarrow[E]{1/3}2
\]

Connect:

\[
2^3\xrightarrow[E]{1/3}
2\xrightarrow[E]{12}2^{12}
\]

Merge:

\[
E_{1/3}E_{12}=E_4
\]

The answer follows directly.

This construction is closely related to earlier triangular composition and change-of-base identities discussed in the Mathematics Stack Exchange thread and Science4All article.

The arrow representation reorganises these identities into a linear calculation procedure.

---

## 11. Parameter Reduction and Common Origins

Suppose three arrows form equivalent routes:

```text
                r
      ┌─────────────────┐
      │                 ▼
      x ── p ──▶ y ── q ──▶ z
```

When all arrows belong to the same family, their parameters form another relationship.

| Original arrows | Induced parameter relationship |
|---|---|
| A | p + q = r |
| M | pq = r |
| E | pq = r |

This is called **Parameter Reduction**.

It requires the common starting value to distinguish the combined parameter uniquely. For M, the starting value must be non-zero. For E, the base must be positive and different from 1.

### 11.1 Common-origin reduction

Given:

\[
x\xrightarrow[R]{p}u
\]

\[
x\xrightarrow[R]{q}v
\]

construct a route from u to v by travelling backwards to the common source and then forwards.

| Relation | Combined path | Reduced parameter |
|---|---|---|
| A | A_(−p) A_q | q − p |
| M | M_(1/p) M_q | q/p |
| E | E_(1/p) E_q | q/p |

This gives a common structural procedure:

**Flip → Connect → Merge**

For exponentiation:

\[
\boxed{
\log_{b^p}(b^q)=\frac qp
}
\]

where b is positive, b ≠ 1 and p ≠ 0.

### 11.2 Worked examples

| Question | Arrow path | Answer |
|---|---|---|
| log₈64 | E_(1/3) E₆ | 2 |
| log₉27 | E_(1/2) E₃ | 3/2 |
| log₂₅125 | E_(1/2) E₃ | 3/2 |
| log_(√2)32 | E₂ E₅ | 10 |
| log_(1/4)8 | E_(−1/2) E₃ | −3/2 |

The calculation follows the same manipulation pattern in each case.

---

## 12. Parallel Relationships

Earlier Triangle of Power explorations, particularly the 3Blue1Brown presentation, demonstrate that exponential relationships can also be combined through shared vertices.

### 12.1 Shared base

\[
b^pb^q=b^{p+q}
\]

### 12.2 Shared exponent

\[
b^pc^p=(bc)^p
\]

### 12.3 Shared result

Suppose:

\[
b^p=a,\qquad c^q=a
\]

Then:

\[
(bc)^{p\oplus q}=a
\]

where harmonic addition is defined as:

\[
p\oplus q=\frac{1}{1/p+1/q}
\]

The relevant bases and exponents must satisfy the necessary domain conditions.

| Fixed position | Base combination | Exponent combination | Result combination |
|---|---|---|---|
| Base | Fixed | Addition | Multiplication |
| Exponent | Multiplication | Fixed | Multiplication |
| Result | Multiplication | Harmonic addition | Fixed |

Sequential reduction simplifies calculation depth.

Parallel reduction simplifies calculation branches.

Both are useful, but they should not be confused.

---

## 13. Can Arrow Algebra Make Calculations Faster?

Consider:

\[
3(2(x+4)+1)+5
\]

The original arrow path is:

\[
A_4M_2A_1M_3A_5
\]

Using Cross and Merge:

\[
M_2A_8A_1M_3A_5
\]

\[
M_2A_9M_3A_5
\]

\[
M_2M_3A_{27}A_5
\]

\[
\boxed{M_6A_{32}}
\]

Therefore:

\[
y=6x+32
\]

The original expression requires five arithmetic operations for each input. The simplified expression requires two.

| Input values | Original evaluation | Simplified evaluation |
|---:|---:|---:|
| 1 | 5 operations | 2 operations |
| 10 | 50 operations | 20 operations |
| 100 | 500 operations | 200 operations |
| 1,000 | 5,000 operations | 2,000 operations |

These figures exclude the initial simplification cost.

The demonstrated saving comes from algebraic simplification, which is also possible using conventional mathematics.

Whether arrow notation makes discovering and performing that simplification faster is an empirical question.

A fair evaluation must consider translation time, writing effort, reasoning difficulty, parameter calculations, error rates and final evaluation time.

---

## 14. Learning Mathematics Through Relationships

### 14.1 Understanding rather than memorising

Richard Skemp's work distinguishes relational understanding from instrumental understanding [5].

Instrumental understanding involves knowing procedures. Relational understanding additionally involves understanding why those procedures work and how mathematical concepts connect.

Relation-First Mathematics seeks to support this second kind of understanding.

A student should not merely memorise that logarithms reverse exponentiation. They should understand that both belong to the same three-variable relationship.

### 14.2 Making inverse operations visible

In a traditional equation, students may learn to move terms from one side to another.

Arrow notation instead makes the sequence of transformations explicit.

\[
x\xrightarrow[A]{3}\xrightarrow[M]{2}y
\]

\[
y\xrightarrow[M]{1/2}\xrightarrow[A]{-3}x
\]

The inverse calculation follows the original path backwards.

This may help learners understand why operations are undone in reverse order.

### 14.3 Understanding mathematical equality

Research by Knuth and colleagues found an association between students' understanding of equality and their performance when solving algebraic equations [6].

Arrow notation offers another way of representing the relationships contained in equations.

Its purpose is not to abolish the equal sign, but to complement it with a representation that makes transformation structure visible.

### 14.4 Learning multiple methods

Research by Rittle-Johnson and Star compared approaches to teaching equation-solving methods [7].

Students who compared alternative methods demonstrated improvements in procedural knowledge and flexibility relative to students who studied the methods separately.

This provides a rationale for teaching conventional algebra and arrow-based calculation alongside one another.

It does not establish that Arrow Algebra itself improves learning.

### 14.5 Encouraging mathematical discovery

A student might be given:

\[
2^3\xrightarrow[E]{?}2^{12}
\]

and encouraged to reconstruct the two known exponential paths.

The student can then discover that the missing exponent is 12 divided by 3.

An identity that might otherwise be memorised can instead emerge from a relationship manipulation.

This is the educational hypothesis at the heart of the project.

---

## 15. A Suggested Learning Path

### Stage 1 — Discover relationships

Introduce A, M and E triangles using small numbers. Ask students to resolve different missing vertices.

### Stage 2 — Understand reversibility

Introduce Flip and Cancel using familiar arithmetic.

### Stage 3 — Build calculation paths

Replace repeated triangle drawings with linear arrows. Introduce Connect and Reverse.

### Stage 4 — Simplify calculations

Introduce Merge, Split and Cross.

Encourage students to find shorter equivalent paths.

### Stage 5 — Discover exponential laws

Introduce common-origin reduction and parameter reduction.

Allow students to derive selected power, root and logarithmic identities.

### Stage 6 — Compare representations

Present the same problem using conventional algebra, triangular notation and arrow notation.

Ask students which method they prefer, why it works and when it is useful.

The objective is mathematical flexibility rather than mandatory adoption of a new notation.

---

## 16. Connections to Computer Science

An arrow path resembles function composition.

For example:

\[
A_3M_2E_4A_5
\]

can be interpreted as:

```python
value = x
value = value + 3
value = value * 2
value = value ** 4
value = value + 5
```

Arrow reduction resembles several established computational techniques.

| Arrow manipulation | Computational counterpart |
|---|---|
| Merge | Operation fusion |
| Cancel | Redundant operation elimination |
| Cross | Algebraic rewriting |
| Connect | Function composition |
| Reverse | Inverse function composition |
| Parameter reduction | Symbolic simplification |

A future implementation could provide an interactive symbolic calculation environment in which learners manipulate arrows directly.

However, human understanding and calculation remain the primary objectives.

The notation should not become more complicated merely to resemble a programming language.

---

## 17. Exercises

### Missing vertices

1. Resolve 7 → A(5) → ?
2. Resolve ? → M(4) → 28.
3. Resolve 3 → E(?) → 81.
4. Resolve 64 → E(1/3) → ?.

### Merge and Cancel

Simplify:

1. A₃ A₅ A₋₂
2. M₂ M₅ M₁/₂
3. E₃ E₄ E₁/₆
4. A₄ M₃ A₋₁₂

### Cross

Simplify:

1. A₅ M₄ A₋₂₀
2. M₂ E₃ M₁/₈
3. A₂ M₃ A₄ M₂

### Reverse

Solve:

\[
3(2x+5)-4=29
\]

### Common-origin reduction

Calculate:

\[
\log_8 64,\qquad
\log_9 27,\qquad
\log_{25}125
\]

### Solutions

| Exercise | Answers |
|---|---|
| Missing vertices | 12; 7; 4; 4 |
| Merge and Cancel | A₆; M₅; E₂; M₃ |
| Cross | M₄; E₃; M₆A₂₀ |
| Reverse | x = 3 |
| Common origins | 2; 3/2; 3/2 |

---

## 18. Limitations and Open Questions

Relation-First Mathematics is an experimental notation and educational framework.

It has several important limitations.

**Non-invertibility.** Squaring unrestricted real numbers, multiplication by zero and constant transformations cannot be inverted uniquely.

**Domain preservation.** Simplification must not introduce invalid values or remove restrictions from the original expression.

**Repeated unknowns.** Expressions such as x² + x generally require branching or additional algebraic techniques.

**Nested exponential parameters.** Expressions such as 2^(3^x) cannot generally be compressed into one E arrow using sequential Merge.

**Numerical difficulty.** An E relation with base 2 and result 7 still requires logarithmic evaluation or numerical approximation.

**Recognition cost.** If identifying an arrow pattern requires first solving the problem conventionally, the alternative notation may provide little advantage.

**Educational evidence.** The proposed notation has not yet been evaluated through controlled educational studies.

These limitations should guide its development.

---

## 19. Experimental Extensions

Further investigations may include:

| Extension | Potential purpose |
|---|---|
| Harmonic relations | Reciprocal arithmetic |
| Affine transformations | Compressing A/M paths |
| Möbius transformations | Compressing compatible fractional-linear paths |
| Logarithmic coordinates | Unifying M/E transformations |
| Rotation arrows | Organising trigonometric identities |
| Constraint networks | Handling multiple connected unknowns |
| Symbolic reduction engines | Automating relationship manipulation |

These extensions are deliberately separated from the introductory AME system.

They should only be incorporated when they demonstrate a clear benefit.

---

## 20. Design Principles

**Relations before operations.**

Treat related operations as different ways of resolving the same mathematical object.

**Reuse before invention.**

Avoid introducing additional primitive operators when existing relations can express the transformation conveniently.

**Reduce before evaluating.**

Simplify mathematical relationships before performing unnecessary calculations.

**Preserve meaning.**

Every manipulation must preserve mathematical validity and relevant restrictions.

**Prefer simplicity over completeness.**

Not every mathematical problem needs to use the same representation.

**Demonstrate rather than assume efficiency.**

Compare the notation against existing methods through worked examples and educational evaluation.

---

## 21. Conclusion

Addition and subtraction share an additive relationship.

Multiplication and division share a multiplicative relationship.

Exponentiation, roots and logarithms share an exponential relationship.

Triangle notation makes these relationships visible. Arrow notation makes them easier to connect, manipulate and reverse.

The central research question is whether a small collection of common manipulation rules can help learners discover mathematical relationships, simplify calculations and solve problems with less procedural memorisation.

The objective is not merely to invent new mathematical symbols, but to investigate a more relational way of thinking about mathematics.

**Three fundamental relations. Multiple resolution directions. A common set of manipulation rules.**

---

## References

### Foundational notation and mathematical inspiration

**[1] Mathematics Stack Exchange contributors (2011–2012).**  
[Alternative notation for exponents, logs and roots?](https://math.stackexchange.com/questions/30046/alternative-notation-for-exponents-logs-and-roots)

An early discussion of unified exponential notation, including triangular relationships, missing vertices, nested structures and composition identities.

**[2] Shillito, B. (2015).**  
[A Radical New Look for Logarithms](https://www.solidangl.es/post/a-radical-new-look-for-logarithms). Solid Angles.

A proposal for reflected radical notation and a discussion of its potential educational advantages.

**[3] Sanderson, G. (2016).**  
[Triangle of Power](https://www.youtube.com/watch?v=sULa9Lc4pck). 3Blue1Brown.

An accessible presentation of the triangular notation and its mathematical patterns.

See also the [official lesson page](https://www.3blue1brown.com/lessons/triangle-of-power/).

**[4] Hoang, L. N.**  
[The Triangle of Power](https://www.science4all.org/article/the-triangle-of-power/). Science4All.

An investigation of the mathematical foundations, definitions and identities of the Triangle of Power.

### Mathematics education

**[5] Skemp, R. R. (1976; reprinted 2006).**  
[Relational Understanding and Instrumental Understanding](https://eric.ed.gov/?id=EJ765695). Mathematics Teaching in the Middle School, 12(2), 88–95.

**[6] Knuth, E. J., Stephens, A. C., McNeil, N. M., & Alibali, M. W. (2006).**  
[Does Understanding the Equal Sign Matter? Evidence from Solving Equations](https://eric.ed.gov/?id=EJ765485). Journal for Research in Mathematics Education.

**[7] Rittle-Johnson, B., & Star, J. R. (2007).**  
[Does Comparing Solution Methods Facilitate Conceptual and Procedural Knowledge? An Experimental Study on Learning to Solve Equations](https://eric.ed.gov/?id=EJ772031). Journal of Educational Psychology, 99(3), 561–574.

### Attribution statement

This book builds on previous proposals for unified mathematical notation and established mathematical identities.

Its proposed contribution is the exploration of AME relations, linear arrow notation, vertex-swap decomposition, common manipulation rules and their potential applications to mathematical learning and calculation.

No claim is made that the underlying arithmetic identities, triangular notation or function-composition principles were originally discovered by this project. Its specific notation and educational methodology require further investigation and evaluation.
