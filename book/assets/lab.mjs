import { solve, evaluate, parse, flip, reduction } from "./math.mjs";
import { triangle, equation, roles, keys, fmt } from "./visual.mjs";
const data = await (await fetch(new URL("cases.json", import.meta.url))).json();
for (const host of document.querySelectorAll(".triangle")) {
  const home = host.hasAttribute("data-home");
  let t = data.triangles[2],
    key = "a";
  const $ = (s) => host.querySelector(s);
  host.innerHTML = `<div class="families">${["Addition", "Multiplication", "Powers"].map((v, i) => `<button data-i="${i}">${v}</button>`).join("")}</div><div class="plot"></div><div class="formula" aria-live="polite"></div><div class="inputs"></div><div role="alert"></div>`;
  function draw() {
    $(".plot").innerHTML = triangle(t, key, true);
    $(".formula").innerHTML = equation(t, key);
    host
      .querySelectorAll("[data-i]")
      .forEach((el, i) => el.setAttribute("aria-pressed", "AME"[i] === t.r));
    document
      .querySelectorAll("[data-question]")
      .forEach(
        (el, i) => (el.textContent = "What is the " + roles[t.r][i] + "?"),
      );
  }
  function reset() {
    draw();
    $("[role=alert]").textContent = "";
    if (!home)
      $(".inputs").innerHTML =
        keys
          .map((k, i) =>
            k === key
              ? ""
              : `<label>${roles[t.r][i]} <input type="number" step="any" data-input="${k}" value="${t[k]}"></label>`,
          )
          .join("") + "<button data-save>Save SVG</button>";
  }
  host.oninput = () => {
    try {
      const values = { r: t.r };
      for (const el of host.querySelectorAll("input"))
        values[el.dataset.input] = el.valueAsNumber;
      t = solve(values);
      $("[data-save]").disabled = false;
      draw();
      $("[role=alert]").textContent = "";
    } catch (e) {
      $("[role=alert]").textContent = e.message;
      $(".formula").textContent = "No answer";
      $(".plot").replaceChildren();
      $("[data-save]").disabled = true;
    }
  };
  function select(k) {
    key = k;
    try {
      t = solve({ ...t, [k]: undefined });
    } catch (e) {
      reset();
      host.oninput();
      return;
    }
    reset();
    $('[data-key="' + key + '"]').focus({ preventScroll: true });
  }
  host.onclick = (e) => {
    const el = e.target.closest("[data-key],[data-i],[data-save]");
    if (!el) return;
    if (el.hasAttribute("data-i")) {
      t = data.triangles[el.dataset.i];
      key = "a";
      reset();
    } else if (el.dataset.key) select(el.dataset.key);
    else {
      let a = document.createElement("a");
      a.download = "relation.svg";
      a.href =
        "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(triangle(t, key));
      a.click();
    }
  };
  host.onkeydown = (e) => {
    if (e.target.dataset.key && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      select(e.target.dataset.key);
    }
  };
  document
    .querySelectorAll("[data-question]")
    .forEach((el, i) => (el.onclick = () => select(keys[i])));
  reset();
}
for (const host of document.querySelectorAll(".path-lab")) {
  host.innerHTML = `<label>Example <select>${data.paths.map((t) => "<option>" + t.name + "</option>").join("")}</select></label>
 <label>Start <input type="number" step="any"></label><label>Path <input class="steps"></label>
 <div class="route"></div><p aria-live="polite"></p>
 <button>Back</button><button>Play</button><button>Step</button><button>Reverse</button><button>Reset</button>
 <label>Speed <select><option>1</option><option>2</option><option>0.5</option></select> ×</label>`;
  const [preset, speed] = host.querySelectorAll("select"),
    [x, path] = host.querySelectorAll("input"),
    [back, play, next, reverse, reset] = host.querySelectorAll("button"),
    route = host.querySelector(".route"),
    caption = host.querySelector("p");
  let trace, i, timer, end;
  function pause() {
    clearInterval(timer);
    timer = null;
    play.textContent = "Play";
  }
  function draw() {
    route.innerHTML =
      "<strong>" +
      fmt(x.valueAsNumber) +
      "</strong>" +
      trace
        .map(
          (t, j) =>
            `<span class="${j < i ? "done" : ""}">${t.r}(${fmt(t.p)}) → <strong>${j < i ? fmt(t.a) : "?"}</strong></span>`,
        )
        .join("");
    caption.innerHTML = i
      ? "Step " + i + " · " + equation(trace[i - 1])
      : "Read from left to right. Play to reveal each result.";
    back.disabled = !i;
    next.disabled = i === trace.length;
    if (next.disabled) pause();
  }
  function compute() {
    pause();
    i = 0;
    trace = [];
    try {
      end = evaluate(x.valueAsNumber, parse(path.value), trace);
      play.disabled = reverse.disabled = false;
      draw();
    } catch (e) {
      route.replaceChildren();
      caption.textContent = e.message;
      back.disabled = play.disabled = next.disabled = reverse.disabled = true;
    }
  }
  preset.onchange = reset.onclick = () => {
    const t = data.paths[preset.selectedIndex];
    x.value = t.x;
    path.value = t.steps;
    compute();
  };
  x.oninput = path.oninput = compute;
  back.onclick = () => {
    pause();
    i--;
    draw();
  };
  next.onclick = () => {
    pause();
    i++;
    draw();
  };
  play.onclick = () => {
    if (timer) return pause();
    if (i === trace.length) i = 0;
    draw();
    play.textContent = "Pause";
    timer = setInterval(
      () => {
        i++;
        draw();
      },
      1400 / Number(speed.value),
    );
  };
  speed.onchange = pause;
  reverse.onclick = () => {
    pause();
    try {
      const steps = parse(path.value).reverse().map(flip);
      evaluate(end, steps);
      x.value = end;
      path.value = steps.map((s) => s.join("")).join(" ");
      compute();
    } catch (e) {
      caption.textContent = e.message;
    }
  };
  reset.click();
}
for (const host of document.querySelectorAll(".rewrite")) {
  const sample = data.paths[1],
    rows = reduction(parse(sample.steps));
  host.classList.add("path-lab");
  host.innerHTML = `<label>Positive start <input type="number" step="any" value="${sample.x}"></label><div class="route"></div><p aria-live="polite"></p><button>Back</button><button>Cross</button><button>Reset</button>`;
  const x = host.querySelector("input"),
    route = host.querySelector(".route"),
    caption = host.querySelector("p"),
    [back, next, reset] = host.querySelectorAll("button");
  let i = 0;
  function draw() {
    route.replaceChildren();
    back.disabled = i === 0;
    next.disabled = i === rows.length - 1;
    next.textContent = i % 2 ? "Cancel" : "Cross";
    try {
      const start = x.valueAsNumber,
        trace = [];
      if (!(start > 0)) throw Error("Choose a positive starting value.");
      const original = evaluate(start, rows[0]),
        out = evaluate(start, rows[i], trace);
      route.innerHTML =
        "<strong>" +
        fmt(start) +
        "</strong>" +
        trace
          .map(
            ({ r, p, a }, j) =>
              `<span class="done ${j >= i % 2 && j < (i % 2) + 2 && i < 4 ? "pair" : ""}">${r}(${fmt(p)}) → <strong>${fmt(a)}</strong></span>`,
          )
          .join("");
      caption.textContent =
        "Original " +
        fmt(original) +
        " · Current " +
        fmt(out) +
        " · " +
        [
          "Triple the shift.",
          "Remove opposite shifts.",
          "Square the multiplier.",
          "Remove reciprocal scales.",
          "Only squaring remains.",
        ][i];
      if (Math.abs(out - original) > 1e-10 * Math.abs(original))
        caption.textContent += " Rounding has changed this result.";
    } catch (e) {
      caption.textContent = e.message;
      next.disabled = true;
    }
  }
  x.oninput = draw;
  next.onclick = () => {
    i++;
    draw();
  };
  back.onclick = () => {
    i--;
    draw();
  };
  reset.onclick = () => {
    i = 0;
    x.value = sample.x;
    draw();
  };
  draw();
}
