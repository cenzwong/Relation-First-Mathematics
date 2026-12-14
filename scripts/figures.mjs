import data from "../book/assets/cases.json" with { type: "json" };
import { triangle } from "../book/assets/visual.mjs";
import { solve } from "../book/assets/math.mjs";
import { writeFileSync } from "node:fs";
for (const { r, b, p } of data.triangles.slice(0, 3))
  writeFileSync(
    new URL("../book/assets/" + r + ".svg", import.meta.url),
    triangle(solve({ r, b, p })),
  );
