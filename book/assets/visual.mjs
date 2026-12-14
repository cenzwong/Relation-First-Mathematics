export const roles = {
  A: ["first addend", "second addend", "sum"],
  M: ["first factor", "second factor", "product"],
  E: ["base", "exponent", "result"],
};
export const keys = ["b", "p", "a"];
export function fmt(n) {
  return String(+n.toPrecision(8));
}
export function equation(t, key = "a") {
  const { r } = t,
    [b, p, a] = keys.map((k) => fmt(t[k]));
  const wrap = (x) => (x.startsWith("-") ? "(" + x + ")" : x);
  if (key === "a")
    return r === "E"
      ? b + "<sup>" + p + "</sup> = " + a
      : b + (r === "A" ? " + " : " × ") + wrap(p) + " = " + a;
  let known = key === "p" ? b : p;
  if (r === "E")
    return (
      (key === "p"
        ? "log<sub>" + b + "</sub> " + a
        : a + "<sup>1/" + wrap(p) + "</sup>") +
      " = " +
      fmt(t[key])
    );
  return a + (r === "A" ? " − " : " ÷ ") + wrap(known) + " = " + fmt(t[key]);
}
export function triangle(t, key = "a", interactive = false) {
  const blue = "#123de2",
    ink = "#0a1536";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" aria-label="${t.r} relation, ${keys.map((k, i) => roles[t.r][i] + " " + fmt(t[k])).join(", ")}" font-family="Georgia,serif" text-anchor="middle">
 <path d="M190 226L300 55L410 226Z" fill="#edf2ff" stroke="${blue}" stroke-width="3"/>
 <text x="300" y="167" font-size="40" font-style="italic" fill="${ink}">${t.r}</text>
 ${keys
   .map((k, i) => {
     const x = 190 + i * 110,
       y = i === 1 ? 55 : 226,
       active = k === key,
       v = fmt(t[k]),
       w = Math.max(25, v.length * 8 + 8);
     return `<g ${interactive ? 'tabindex="0" role="button" data-key="' + k + '" aria-pressed="' + active + '"' : ""} transform="translate(${x} ${y})">
 <rect class="${active ? "chosen" : ""}" x="-${w}" width="${2 * w}" y="-25" height="50" rx="25" fill="${active ? blue : "white"}" stroke="${blue}" stroke-width="3"/>
 <text font-size="${v.length > 3 ? 21 : 32}" fill="${active ? "white" : blue}" y="10">${v}</text>
 <text class="role-label" font-style="italic" y="${i === 1 ? -35 : 51}" font-size="24" fill="${ink}">${roles[t.r][i]}</text></g>`;
   })
   .join("")}</svg>`;
}
