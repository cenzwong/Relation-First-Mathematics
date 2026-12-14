function requireValue(ok, message = "Enter finite numbers.") {
  if (!ok) throw Error(message);
}
function divide(a, b) {
  requireValue(
    b !== 0,
    "Division by zero. This corner has no unique solution.",
  );
  return a / b;
}
export function apply(r, b, p) {
  requireValue(["A", "M", "E"].includes(r) && [b, p].every(Number.isFinite));
  requireValue(r !== "E" || b > 0, "Powers require a positive base.");
  const a = r === "A" ? b + p : r === "M" ? b * p : b ** p;
  requireValue(
    Number.isFinite(a) && (a !== 0 || r === "A" || (r === "M" && (!b || !p))),
    "Outside numerical range.",
  );
  return a;
}
export function flip([r, p]) {
  return [r, r === "A" ? -p : divide(1, p)];
}
export function solve({ r, b, p, a }) {
  requireValue(
    [b, p, a].filter((x) => x === undefined).length === 1,
    "Supply two corners.",
  );
  if (a !== undefined) {
    requireValue(
      Number.isFinite(a) && (r !== "E" || a > 0),
      "Enter a valid result. Powers give positive values.",
    );
    if (b === undefined) b = apply(r, a, flip([r, p])[1]);
    else
      p =
        r === "A"
          ? a - b
          : r === "M"
            ? divide(a, b)
            : divide(Math.log(a), Math.log(b));
  }
  const result = apply(r, b, p);
  requireValue(
    a === undefined ||
      Math.abs(result - a) <= 1e-10 * Math.max(Math.abs(a), Math.abs(result)),
    "Unstable reconstruction.",
  );
  return { r, b, p, a: result };
}
export function parse(path) {
  return path
    .trim()
    .split(/\s+/)
    .map((token) => {
      requireValue(
        /^[AME][+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(token),
        "Use arrows like A2 M3 E0.5.",
      );
      const p = Number(token.slice(1));
      requireValue(Number.isFinite(p));
      return [token[0].toUpperCase(), p];
    });
}
export function evaluate(x, path, trace) {
  requireValue(Number.isFinite(x));
  for (const [r, p] of path) {
    const a = apply(r, x, p);
    trace?.push({ r, b: x, p, a });
    x = a;
  }
  return x;
}
// Follow the two crossings in the worked example, validating each move.
export function reduction(path) {
  const rows = [path];
  for (let move = 0; move < 2; move++) {
    const [[r, p], [s, q], ...rest] = rows.at(-1);
    requireValue(
      r + s === "AM" || (r + s === "ME" && p > 0),
      "Unsupported crossing",
    );
    const updated = apply(s, p, q);
    rows.push([[s, q], [r, updated], ...rest]);
    requireValue(
      rest[0][0] === r && rest[0][1] === flip([r, updated])[1],
      "Not inverse neighbours",
    );
    rows.push([[s, q], ...rest.slice(1)]);
  }
  return rows;
}
