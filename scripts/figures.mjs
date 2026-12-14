import data from "../book/assets/cases.json" with { type: "json" };
import { triangle } from "../book/assets/visual.mjs";
import { solve } from "../book/assets/math.mjs";
import { writeFileSync } from "node:fs";
for (const { r, b, p } of data.triangles.slice(0, 3))
  writeFileSync(
    new URL("../book/assets/" + r + ".svg", import.meta.url),
    triangle(solve({ r, b, p })),
  );

// Static path diagrams for both Quarto formats.
const blue = "#123de2",
  ink = "#0a1536",
  teal = "#006958";
function label(x, y, value, color = ink, size = 22) {
  return `<text x="${x}" y="${y + size * 0.34}" fill="${color}" font-size="${size}">${value}</text>`;
}
function line(d, color = blue) {
  return `<path d="${d}" stroke="${color}" stroke-width="2.5" fill="none"/>`;
}
function arrow(x, y, end, color = blue) {
  const dx = Math.sign(end - x) * 10;
  return line(`M${x} ${y}H${end}m${-dx} -6l${dx} 6l${-dx} 6`, color);
}
function down(x, y, end) {
  return line(`M${x} ${y}V${end}m-6 -9l6 9l6 -9`);
}
function figure(name, height, title, elements) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${height}" font-family="DejaVu Sans,sans-serif" text-anchor="middle" font-weight="600">
<title>${title}</title>
<rect width="640" height="${height}" rx="16" fill="#f4f7ff"/>
${elements.flat(Infinity).join("\n")}
</svg>\n`;
  writeFileSync(
    new URL("../book/assets/" + name + ".svg", import.meta.url),
    svg,
  );
}

for (const [name, mid, end] of [
  ["origin", "8", "4096"],
  ["powers", "2³", "2¹²"],
]) {
  figure(name, 200, "Two routes from 2 to " + end, [
    label(70, 84, 2, ink, 32),
    label(560, 84, end, ink, 32),
    arrow(100, 84, 493),
    label(310, 48, "E(12)", blue, 26),
    line("M70 111V155", teal),
    arrow(70, 155, 270, teal),
    label(310, 155, mid, ink, 32),
    label(170, 129, "E(3)", teal),
    line("M350 155H560V114m-6 10l6 -10l6 10", teal),
    label(445, 129, "E(?)", teal),
  ]);
}

function chain(y, values, ops, reverse = false) {
  const step = 520 / ops.length,
    color = reverse ? teal : blue;
  return values.map((v, i) => {
    const x = 60 + i * step;
    const items = [label(x, y, v, ink, 26)];
    if (i < ops.length) {
      const a = x + 27,
        b = x + step - 27;
      items.push(
        reverse ? arrow(b, y, a, color) : arrow(a, y, b, color),
        label(x + step / 2, y - 26, ops[i], color, 20),
      );
    }
    return items;
  });
}
const values = [1, 3, 9, 81, 88];
figure("reversal", 166, "Forward and inverse paths", [
  chain(55, values, ["A2", "M3", "E2", "A7"]),
  chain(135, values, ["A(−2)", "M(⅓)", "E(½)", "A(−7)"], true),
]);
figure("parameter", 344, "Recover the exponent and undo its input path", [
  line("M320 48L226 158H414Z"),
  label(320, 26, "p = 9", blue, 25),
  label(320, 117, "E", blue, 32),
  label(199, 158, 2),
  label(450, 158, 512),
  chain(231, ["x", "u", "p"], ["M2", "A1"]),
  chain(307, [4, 8, 9], ["M(½)", "A(−1)"], true),
]);
figure("cancel", 194, "Reduce five operations to squaring", [
  ["x", "A2", "M3", "A(−6)", "E2", "M(1/9)", "y"].map((v, i) => {
    const x = 32 + i * 96;
    return [
      label(x, 36, v, ink, 19),
      i < 6 ? arrow(x + (i === 5 ? 39 : 33), 36, x + (i === 4 ? 54 : 62)) : [],
    ];
  }),
  down(320, 59, 120),
  label(450, 91, "Cross and Cancel", teal, 21),
  label(32, 155, "x"),
  arrow(60, 155, 283),
  label(320, 155, "E2", blue, 26),
  arrow(357, 155, 580),
  label(608, 155, "y"),
]);
const tree = [];
for (let level = 0; level <= 3; level++) {
  const n = 2 ** level,
    y = 30 + level * 78;
  for (let i = 0; i < 8; i += n) {
    const x = 16 + (i + n / 2) * 76;
    if (level) {
      const d = n * 19;
      tree.push(line(`M${x - d} ${y - 58}L${x} ${y - 20}L${x + d} ${y - 58}`));
    }
    tree.push(
      label(
        x,
        y,
        "T" + (i + n) + (level ? (n > 2 ? " … " : "") + "T" + (i + 1) : ""),
        level ? teal : ink,
      ),
    );
  }
}
figure(
  "composition",
  296,
  "Balanced composition of eight transformations",
  tree,
);

figure("compiler", 498, "Candidate selection and evaluation", [
  [
    "Expression or relation network",
    "Typed AME IR with domain and numeric semantics",
    "Local rewrites and equivalent representations",
    "Candidate block detection",
  ].map((v, i) => [
    label(320, 30 + i * 68, v, ink, 20),
    i < 3 ? down(320, 51 + i * 68, 76 + i * 68) : [],
  ]),
  line("M320 255V270H110M320 270H530M110 350V368H530V350M320 350V368"),
  ["Affine", "Projective", "Power form"].map((v, i) => [
    down(110 + i * 210, 270, 299),
    label(110 + i * 210, 325, v, teal),
  ]),
  down(320, 368, 388),
  label(
    320,
    410,
    "Cost model: runtime, memory, accuracy, parallel depth",
    ink,
    19,
  ),
  down(320, 429, 448),
  label(
    320,
    471,
    "Direct evaluation / guarded inverse / parallel scan",
    blue,
    20,
  ),
]);
