import assert from "node:assert/strict";
import data from "../book/assets/cases.json" with { type: "json" };
import {
  solve,
  evaluate,
  parse,
  flip,
  reduction,
} from "../book/assets/math.mjs";
import { keys, triangle, equation } from "../book/assets/visual.mjs";
function close(a, b) {
  assert.ok(Math.abs(a - b) <= data.tolerance * Math.abs(b));
}
for (const t of data.triangles) {
  for (const k of keys) {
    const out = solve({ ...t, [k]: undefined });
    close(out[k], t[k]);
    assert.ok(
      triangle(out, k, true).includes(
        'data-key="' + k + '" aria-pressed="true"',
      ),
    );
    assert.ok(equation(out, k).includes(" = "));
  }
}
for (const t of data.paths) {
  const trace = [],
    path = parse(t.steps),
    end = evaluate(t.x, path, trace);
  assert.equal(trace.length, t.values.length);
  trace.forEach(({ a }, i) => close(a, t.values[i]));
  close(evaluate(end, path.reverse().map(flip)), t.x);
}
for (const x of [
  { r: "E", b: 1, a: 1 },
  { r: "M", p: 0, a: 2 },
  { r: "E", b: -1, p: 2 },
  { r: "E", p: 0, a: 1 },
])
  assert.throws(() => solve(x));
assert.throws(() => parse("A<script>"));
assert.throws(() => flip(["M", 0]));
for (const row of reduction(parse(data.paths[1].steps)))
  for (const x of [1, 2, 5, 10]) close(evaluate(x, row), x * x);
