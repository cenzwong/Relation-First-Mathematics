import json
import math
import re
from pathlib import Path

import pytest
import sympy as s
from hypothesis import given
from hypothesis import strategies as st

from relation_first import Arrow, Triangle, evaluate, resolve, reverse

cases = json.loads(Path("book/assets/cases.json").read_text())


def arrows(text):
    return tuple(Arrow(t[0], float(t[1:])) for t in text.split())


@pytest.mark.parametrize("case", cases["triangles"])
def test_corners(case):
    for k in "bpa":
        args = case.copy()
        expected = args.pop(k)
        assert resolve(**args).diagram()[k] == pytest.approx(
            expected, rel=cases["tolerance"]
        )


@pytest.mark.parametrize("case", cases["paths"])
def test_path(case):
    trace = []
    path = arrows(case["steps"])
    out = evaluate(case["x"], *path, trace=trace)
    assert [t.a for t in trace] == pytest.approx(case["values"], rel=cases["tolerance"])
    assert evaluate(out, *reverse(*path)) == pytest.approx(case["x"])


@pytest.mark.parametrize(
    "r,b,p,a",
    [
        ("E", 1, None, 1),
        ("E", 0, 3, None),
        ("E", None, 0, 1),
        ("E", 2, None, 0),
        ("M", 0, None, 5),
        ("M", None, 0, 0),
        ("Z", 1, 2, None),
        ("A", math.inf, 3, None),
        ("A", 1, 2, 3),
        ("A", None, None, None),
    ],
)
def test_invalid(r, b, p, a):
    with pytest.raises(ValueError):
        resolve(r, b=b, p=p, a=a)


@given(st.integers(1, 10), st.integers(1, 4), st.integers(1, 4))
def test_laws(x, p, q):
    for r in "AME":
        a, b = Arrow(r, p), Arrow(r, q)
        assert a.flip()(a(x)) == pytest.approx(x)
        assert a.merge(b)(x) == b(a(x))
        assert Triangle(r, x, p) == resolve(r, b=x, p=p)
    for r, t in ("AM", "ME", "MA", "EM"):
        a, b = Arrow(r, p), Arrow(t, q)
        assert evaluate(x, *a.cross(b)) == pytest.approx(b(a(x)))


def test_domains():
    assert evaluate(0, Arrow("M", 0)) == 0
    assert evaluate(1, Arrow("E", 0)) == 1
    for r in "ME":
        with pytest.raises(ValueError):
            Arrow(r, 0).flip()
    with pytest.raises(ValueError):
        Arrow("M", -1).cross(Arrow("E", 2))


def test_symbolic():
    x, p, q = s.symbols("x p q", positive=True)
    assert s.expand((x + p) * q - x * q - p * q) == 0
    assert s.simplify((x * p) ** q - x**q * p**q) == 0
    assert s.simplify((x**p) ** q - x ** (p * q)) == 0
    assert s.simplify(s.log(x**q) / s.log(x**p) - q / p) == 0
    assert s.expand((3 * (x + 2) - 6) ** 2 / 9 - x**2) == 0
    assert s.solve((3 * (x + 2)) ** 2 + 7 - 88, x) == [1]
    y = s.Symbol("y", real=True)
    assert s.solve((3 * (y + 2)) ** 2 + 7 - 88, y) == [-5, 1]
    assert s.expand(3 * (2 * (x + 4) + 1) + 5) == 6 * x + 32


def test_exercises():
    for b, a, p in [
        (8, 64, 2),
        (9, 27, 1.5),
        (25, 125, 1.5),
        (0.25, 8, -1.5),
        (3, 81, 4),
    ]:
        assert resolve("E", b=b, a=a).p == pytest.approx(p)
    assert resolve("A", b=7, p=5).a == 12
    assert resolve("M", p=4, a=28).b == 7
    assert resolve("E", b=64, p=1 / 3).a == pytest.approx(4)
    for original, reduced in [
        ("A3 A5 A-2", "A6"),
        ("M2 M5 M0.5", "M5"),
        ("A4 M3 A-12", "M3"),
        ("A5 M4 A-20", "M4"),
        ("M2 E3 M0.125", "E3"),
        ("A2 M3 A4 M2", "M6 A20"),
    ]:
        for x in range(1, 9):
            assert evaluate(x, *arrows(original)) == evaluate(x, *arrows(reduced))
    assert evaluate(2, *arrows("E3 E4"), Arrow("E", 1 / 6)) == pytest.approx(4)
    assert 2**6 == 4**3 == 8 ** (1 / (1 / 6 + 1 / 3))
    assert 2 ** (3 * 2 + 1) == 128
    assert (1e16 + 1) - 1e16 == 0


def test_snippets():
    for file in Path("book").glob("*.qmd"):
        for snippet in re.findall(r"~~~python\n(.*?)~~~", file.read_text(), re.S):
            exec(snippet, {})
