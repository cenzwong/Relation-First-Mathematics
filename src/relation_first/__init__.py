"""Real AME relations. Arithmetic uses finite floating-point values."""

from dataclasses import dataclass
from math import isclose, isfinite, log


def check(r: str, *values: float) -> None:
    if r not in ("A", "M", "E") or not all(isfinite(x) for x in values):
        raise ValueError("Expected A/M/E and finite numbers")


def divide(x: float, y: float) -> float:
    if y == 0:
        raise ValueError("No unique solution")
    return x / y


@dataclass(frozen=True)
class Arrow:
    r: str
    p: float

    def __post_init__(self) -> None:
        check(self.r, self.p)

    def __call__(self, b: float) -> float:
        check(self.r, b)
        if self.r == "E" and b <= 0:
            raise ValueError("Positive base required")
        a = b + self.p if self.r == "A" else b * self.p if self.r == "M" else b**self.p
        check(self.r, a)
        if a == 0 and (self.r == "E" or self.r == "M" and b and self.p):
            raise ValueError("Underflow")
        return a

    def flip(self) -> "Arrow":
        return Arrow(self.r, -self.p if self.r == "A" else divide(1, self.p))

    def merge(self, next_arrow: "Arrow") -> "Arrow":
        if self.r != next_arrow.r:
            raise ValueError("Different families")
        return Arrow(self.r, Arrow("A" if self.r == "A" else "M", next_arrow.p)(self.p))

    def cross(self, other: "Arrow") -> tuple["Arrow", "Arrow"]:
        if self.r + other.r == "AM" or self.r + other.r == "ME" and self.p > 0:
            return other, Arrow(self.r, other(self.p))
        if self.r + other.r == "MA" or self.r + other.r == "EM" and other.p > 0:
            return Arrow(other.r, self.flip()(other.p)), self
        raise ValueError("Unsupported crossing")


@dataclass(frozen=True)
class Triangle:
    r: str
    b: float
    p: float

    @property
    def a(self) -> float:
        return Arrow(self.r, self.p)(self.b)

    def __post_init__(self) -> None:
        _ = self.a

    def diagram(self) -> dict[str, str | float]:
        return {"r": self.r, "b": self.b, "p": self.p, "a": self.a}


def resolve(
    r: str, *, b: float | None = None, p: float | None = None, a: float | None = None
) -> Triangle:
    check(r, *(x for x in (a, b, p) if x is not None))
    if a is None and b is not None and p is not None:
        return Triangle(r, b, p)
    if a is None or (b is None) == (p is None):
        raise ValueError("Supply two corners")
    if r == "E" and a <= 0:
        raise ValueError("Positive result required")
    if b is None:
        assert p is not None
        b = Arrow(r, p).flip()(a)
    else:
        p = a - b if r == "A" else divide(a, b) if r == "M" else divide(log(a), log(b))
    result = Triangle(r, b, p)
    if not isclose(result.a, a, rel_tol=1e-10):
        raise ValueError("Unstable reconstruction")
    return result


def evaluate(x: float, *path: Arrow, trace: list[Triangle] | None = None) -> float:
    check("A", x)
    for step in path:
        if trace is not None:
            trace.append(Triangle(step.r, x, step.p))
        x = step(x)
    return x


def reverse(*path: Arrow) -> tuple[Arrow, ...]:
    return tuple(step.flip() for step in reversed(path))
