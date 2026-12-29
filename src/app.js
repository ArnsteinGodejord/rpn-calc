import {
  DENOMINATIONS,
  DISPLAY_UNITS,
  add,
  convertTarget,
  unitMatches,
  div,
  exponential,
  formatQuantity,
  hasTrailingUnit,
  logarithm,
  mul,
  parseInput,
  raise,
  reciprocal,
  squareRoot,
  stripTrailingUnit,
  sub,
  trig,
  unitRejectMessage,
} from "./quantity.js?v=28";
import { solvePolynomial } from "./polynomial.js?v=28";

const VISIBLE_ROOTS = 3;

function menu(keys) {
  const row = keys.slice();
  while (row.length < 6) row.push({ label: "", act: "noop" });
  return row;
}

const CATEGORIES = [
  { label: "Length", rows: [
    menu([
      { label: "ft", act: "unit:ft" },
      { label: "in", act: "unit:in" },
      { label: "m", act: "unit:m" },
      { label: "mm", act: "unit:mm" },
      { label: "'", act: "foot" },
      { label: '"', act: "inch" },
    ]),
    menu([
      { label: "ft-in", act: "unit:ftin" },
      { label: "/", act: "slash" },
      { label: "km", act: "unit:km" },
      { label: "mi", act: "unit:mi" },
      { label: "nmi", act: "unit:nmi" },
    ]),
  ] },
  { label: "Area", rows: [
    menu([
      { label: "ft²", act: "unit:ft^2" },
      { label: "in²", act: "unit:in^2" },
      { label: "m²", act: "unit:m^2" },
      { label: "mm²", act: "unit:mm^2" },
      { label: "km²", act: "unit:km^2" },
      { label: "acre", act: "unit:acre" },
    ]),
    menu([
      { label: "ha", act: "unit:ha" },
      { label: "mi²", act: "unit:mi^2" },
    ]),
  ] },
  { label: "Volume", rows: [
    menu([
      { label: "ft3", act: "unit:ft^3" },
      { label: "in3", act: "unit:in^3" },
      { label: "yd3", act: "unit:yd^3" },
      { label: "m3", act: "unit:m^3" },
      { label: "L", act: "unit:L" },
      { label: "gal", act: "unit:gal" },
    ]),
    menu([
      { label: "cm3", act: "unit:cm^3" },
      { label: "mm3", act: "unit:mm^3" },
    ]),
  ] },
  { label: "Force", rows: [menu([
    { label: "lbf", act: "unit:lbf" },
    { label: "kip", act: "unit:kip" },
    { label: "kN", act: "unit:kN" },
    { label: "tf", act: "unit:tf" },
    { label: "N", act: "unit:N" },
    { label: "MN", act: "unit:MN" },
  ])] },
  { label: "Moment", rows: [menu([
    { label: "kip-ft", act: "unit:kip-ft" },
    { label: "kip-in", act: "unit:kip-in" },
    { label: "lbf-ft", act: "unit:lbf-ft" },
    { label: "lbf-in", act: "unit:lbf-in" },
    { label: "kNm", act: "unit:kNm" },
    { label: "MNm", act: "unit:MNm" },
  ])] },
  { label: "Press", rows: [
    menu([
      { label: "psi", act: "unit:psi" },
      { label: "ksi", act: "unit:ksi" },
      { label: "kPa", act: "unit:kPa" },
      { label: "MPa", act: "unit:MPa" },
    ]),
    menu([
      { label: "psf", act: "unit:psf" },
      { label: "ksf", act: "unit:ksf" },
      { label: "Pa", act: "unit:Pa" },
    ]),
  ] },
  { label: "Load", rows: [menu([
    { label: "lb/ft", act: "unit:lb/ft" },
    { label: "kip/ft", act: "unit:kip/ft" },
    { label: "N/m", act: "unit:N/m" },
    { label: "kN/m", act: "unit:kN/m" },
    { label: "kN/ft", act: "unit:kN/ft" },
  ])] },
  { label: "Mass", rows: [menu([
    { label: "lb", act: "unit:lb" },
    { label: "t", act: "unit:t" },
    { label: "ton", act: "unit:ton" },
    { label: "lton", act: "unit:lton" },
    { label: "kg", act: "unit:kg" },
    { label: "g", act: "unit:g" },
  ])] },
  { label: "Dens", rows: [menu([
    { label: "T/m3", act: "unit:t/m^3" },
    { label: "kg/m3", act: "unit:kg/m^3" },
    { label: "g/cm3", act: "unit:g/cm^3" },
    { label: "lb/ft3", act: "unit:lb/ft^3" },
  ])] },
  { label: "Sp wt", rows: [menu([
    { label: "kN/m3", act: "unit:kN/m^3" },
    { label: "N/m3", act: "unit:N/m^3" },
    { label: "pcf", act: "unit:pcf" },
    { label: "kip/ft3", act: "unit:kip/ft^3" },
  ])] },
  { label: "Time", rows: [menu([
    { label: "s", act: "unit:s" },
    { label: "min", act: "unit:min" },
    { label: "hr", act: "unit:hr" },
    { label: "d", act: "unit:d" },
    { label: ":", act: "colon" },
    { label: "hms", act: "hms" },
  ]),
  menu([
    { label: "h:m:s", act: "clock" },
  ])] },
  { label: "Speed", rows: [
    menu([
      { label: "mph", act: "unit:mi/hr" },
      { label: "ft/s", act: "unit:ft/s" },
      { label: "km/h", act: "unit:km/hr" },
      { label: "m/s", act: "unit:m/s" },
      { label: "knot", act: "unit:knot" },
    ]),
    menu([
      { label: "ft/min", act: "unit:ft/min" },
      { label: "ft/hr", act: "unit:ft/hr" },
      { label: "in/s", act: "unit:in/s" },
      { label: "in/min", act: "unit:in/min" },
      { label: "in/hr", act: "unit:in/hr" },
      { label: "mi/min", act: "unit:mi/min" },
    ]),
    menu([
      { label: "mi/s", act: "unit:mi/s" },
      { label: "m/min", act: "unit:m/min" },
      { label: "m/hr", act: "unit:m/hr" },
      { label: "mm/s", act: "unit:mm/s" },
      { label: "mm/min", act: "unit:mm/min" },
      { label: "mm/hr", act: "unit:mm/hr" },
    ]),
    menu([
      { label: "km/s", act: "unit:km/s" },
      { label: "km/min", act: "unit:km/min" },
      { label: "km/hr", act: "unit:km/hr" },
    ]),
  ] },
  { label: "Accel", rows: [menu([
    { label: "ft/s2", act: "unit:ft/s^2" },
    { label: "m/s2", act: "unit:m/s^2" },
    { label: "g", act: "unit:g0" },
  ])] },
  { label: "Pace", rows: [menu([
    { label: "min/mi", act: "unit:min/mi" },
    { label: "min/km", act: "unit:min/km" },
    { label: "mph", act: "unit:mi/hr" },
    { label: "km/h", act: "unit:km/hr" },
  ])] },
  { label: "Tools", rows: [menu([
    { label: "SWAP", act: "swap" },
    { label: "FRAC", act: "display:fraction" },
    { label: "DEC", act: "display:decimal" },
  ])] },
];

const PICKER_PAGES = [
  ["Length", "Area", "Volume", "Force", "Moment", "Press", "Load", "Mass", "Dens", "Sp wt", "Time", "Speed"],
  ["Accel", "Pace", "Tools", "More"],
];

const COEFF_LETTERS = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];

const APPS = [
  menu([
    { label: "Poly eq", act: "wiz-poly" },
    { label: "CANCL", act: "wiz-cancel" },
  ]),
  blankMenu(),
];

const POLY_DEGREE = [
  menu([2, 3, 4, 5, 6, 7].map((degree) => ({ label: String(degree), act: `poly-deg:${degree}` }))),
  menu([
    { label: "8", act: "poly-deg:8" },
    { label: "CANCL", act: "wiz-cancel" },
  ]),
];

const EXTRA = [
  menu([
    { label: "1/4", act: "denom:4" },
    { label: "1/8", act: "denom:8" },
    { label: "1/16", act: "denom:16" },
    { label: "1/32", act: "denom:32" },
    { label: "1/64", act: "denom:64" },
    { label: "1/128", act: "denom:128" },
  ]),
  menu([
    { label: "SPC", act: "space" },
    { label: "CLR", act: "clear" },
  ]),
];

const PAD = [
  [
    { act: "dead", label: "HIST" },
    { act: "dead", label: "EVAL" },
    { act: "foot", label: "'" },
    { act: "dead", label: "SYMB" },
    { act: "del", label: "DEL", orange: "CLEAR" },
  ],
  [
    { act: "yx", label: "yˣ", orange: "LOG", left: "10^x" },
    { act: "sqrt", label: "√x", orange: "LN", left: "e^x" },
    { act: "sin", label: "SIN", orange: "ASIN", left: "SINH" },
    { act: "cos", label: "COS", orange: "ACOS", left: "COSH" },
    { act: "tan", label: "TAN", orange: "ATAN", left: "TANH" },
  ],
  [
    { act: "eex", label: "EEX" },
    { act: "chs", label: "+/−" },
    { act: "square", label: "x²" },
    { act: "recip", label: "1/x" },
    { act: "div", label: "÷" },
  ],
  [
    { act: "dead", label: "α", light: true },
    { act: "digit:7", label: "7" },
    { act: "digit:8", label: "8" },
    { act: "digit:9", label: "9" },
    { act: "mul", label: "×" },
  ],
  [
    { act: "shift-left", label: "LS", light: true },
    { act: "digit:4", label: "4" },
    { act: "digit:5", label: "5" },
    { act: "digit:6", label: "6" },
    { act: "sub", label: "−" },
  ],
  [
    { act: "shift-right", label: "RS", orangeKey: true },
    { act: "digit:1", label: "1" },
    { act: "digit:2", label: "2" },
    { act: "digit:3", label: "3" },
    { act: "add", label: "+" },
  ],
  [
    { act: "cancel", label: "ON" },
    { act: "digit:0", label: "0" },
    { act: "digit:.", label: "." },
    { act: "space", label: "SPC" },
    { act: "enter", label: "ENTER" },
  ],
];

const state = {
  stack: [],
  entry: "",
  cursor: 0,
  editing: false,
  shift: null,
  denom: 16,
  mode: "fraction",
  unit: "ftin",
  system: "us",
  angle: "deg",
  category: "Length",
  categoryRow: 0,
  extra: false,
  picker: false,
  pickerPage: 0,
  wizard: null,
  backToPicker: false,
  message: "",
  choose: null,
};

const root = document.querySelector("#app");

loadSettings();
render();
window.addEventListener("keydown", onKeyDown);
window.addEventListener("pointerup", finishBuzz);

function loadSettings() {
  try {
    const denom = Number(localStorage.getItem("rpn.denom"));
    const mode = localStorage.getItem("rpn.mode");
    const unit = localStorage.getItem("rpn.unit");
    const system = localStorage.getItem("rpn.system");
    const angle = localStorage.getItem("rpn.angle");
    if (DENOMINATIONS.includes(denom)) state.denom = denom;
    if (mode === "fraction" || mode === "decimal") state.mode = mode;
    if (DISPLAY_UNITS.includes(unit)) state.unit = unit;
    if (system === "iso" || system === "us") state.system = system;
    if (angle === "deg" || angle === "rad") state.angle = angle;
  } catch {
    /* private mode */
  }
}

function saveSettings() {
  try {
    localStorage.setItem("rpn.denom", String(state.denom));
    localStorage.setItem("rpn.mode", state.mode);
    localStorage.setItem("rpn.unit", state.unit);
    localStorage.setItem("rpn.system", state.system);
    localStorage.setItem("rpn.angle", state.angle);
  } catch {
    /* private mode */
  }
}

function render() {
  const shiftClass = state.shift === "right" ? "shift-right" : state.shift === "left" ? "shift-left" : "";
  root.innerHTML = `
    <div class="device ${shiftClass}">
      <div class="bezel">
        <div class="lcd">
          <div class="header">
            <span class="brand">RPN <button data-act="toggle-system" aria-label="Unit system"><b>${state.system === "us" ? "US" : "ISO"}</b></button> <button data-act="toggle-angle" aria-label="Angle mode"><b>${state.angle === "rad" ? "RAD" : "DEG"}</b></button></span>
            <span class="shift-flag">${state.shift === "left" ? "LS" : state.shift === "right" ? "RS" : ""}</span>
            <button class="status" data-act="mode" aria-label="Settings"><b>${state.mode === "decimal" ? "DEC" : "FRAC"}</b> 1/${state.denom} ${unitLabel(state.unit)}</button>
          </div>
          ${state.choose ? renderChoose() : state.wizard?.kind === "roots" ? renderRootVector() : renderStack()}
          <div class="message">${escapeHtml(state.message)}</div>
          ${state.choose ? "" : `<div class="command">${renderCommand()}</div>`}
        </div>
      </div>
      <div class="menus">${renderMenus()}</div>
      <div class="nav">
        ${navKey("apps", "APP")}
        ${navKey("mode", "MODE")}
        ${navKey("dead", "TOOL")}
        ${navKey("up", "▲", "up")}
        ${navKey("categories", "CAT")}
        ${navKey("prev", "PREV")}
        ${navKey("next", "NXT")}
        ${navKey("left", "◀")}
        ${navKey("down", "▼")}
        ${navKey("right", "▶")}
      </div>
      <div class="pad">
        ${PAD.map((row) => row.map(renderPadKey).join("")).join("")}
      </div>
    </div>
  `;
  root.querySelectorAll("[data-act]").forEach((button) => {
    button.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      activateKey(button.dataset.act);
    });
    button.addEventListener("click", (event) => {
      if (event.detail !== 0) return;
      activateKey(button.dataset.act);
    });
  });
  const marked = root.querySelector(".root-row.marked");
  if (marked) marked.scrollIntoView({ block: "nearest" });
  const stack = root.querySelector(".stack");
  if (stack) stack.scrollTop = stack.scrollHeight;
}

function renderStack() {
  const levels = state.stack.length ? state.stack : [null];
  const rows = [];
  for (let level = levels.length; level >= 1; level -= 1) {
    const item = levels[level - 1];
    const text = item
      ? formatQuantity(item, { denom: state.denom, mode: state.mode, unit: state.unit, system: state.system })
      : "";
    rows.push(
      `<div class="level"><span class="n">${level}:</span><span class="v">${escapeHtml(text)}</span></div>`,
    );
  }
  return `<div class="stack">${rows.join("")}</div>`;
}

function renderCommand() {
  const prefix = state.wizard?.kind === "coeff" ? `${COEFF_LETTERS[state.wizard.coeffs.length] || "a"} = ` : "";
  if (!state.editing && !prefix) return "";
  const before = escapeHtml(state.entry.slice(0, state.cursor));
  const after = escapeHtml(state.entry.slice(state.cursor));
  return `${prefix}${before}<span class="caret"></span>${after}`;
}

function renderRootVector() {
  const { roots, mark } = state.wizard;
  const { start, size } = rootWindow(roots.length, mark);
  const rows = [];
  for (let index = start; index < start + size; index += 1) {
    const marked = index === mark ? " marked" : "";
    rows.push(`<div class="root-row${marked}"><span class="v">${escapeHtml(formatRoot(roots[index]))}</span></div>`);
  }
  return `<div class="vector"><div class="bracket"></div><div class="vector-col">${rows.join("")}</div><div class="bracket right"></div></div>`;
}

function rootWindow(count, mark) {
  const size = Math.min(VISIBLE_ROOTS, count);
  let start = mark - Math.floor((size - 1) / 2);
  if (start < 0) start = 0;
  if (start > count - size) start = Math.max(0, count - size);
  return { start, size };
}

function formatRoot(root) {
  return formatQuantity({ value: root.re, imag: root.im || 0, dim: { l: 0, m: 0, t: 0 }, unit: null }, { mode: "decimal" });
}

function renderMenuKey(item) {
  const selected =
    item.act === `denom:${state.denom}` ||
    item.act === `display:${state.mode}` ||
    item.act === `system:${state.system}`
      ? " menu-on"
      : "";
  return `<button class="key menu-key${selected}" data-act="${item.act}" aria-label="${escapeHtml(item.label)}"><span class="main">${escapeHtml(item.label)}</span></button>`;
}

function renderMenus() {
  return visibleMenus()
    .map((menu) => `<div class="menu-row">${menu.map(renderMenuKey).join("")}</div>`)
    .join("");
}

function renderChoose() {
  const displayButtons = ["fraction", "decimal"]
    .map((mode) => {
      const on = state.choose.mode === mode ? "on" : "";
      const label = mode === "fraction" ? "Fraction" : "Decimal";
      return `<button class="${on}" data-act="choose-mode:${mode}">${label}</button>`;
    })
    .join("");
  const denomButtons = DENOMINATIONS.map((denom) => {
    const on = state.choose.denom === denom ? "on" : "";
    return `<button class="${on}" data-act="choose-denom:${denom}">1/${denom}</button>`;
  }).join("");
  const systemButtons = ["iso", "us"]
    .map((system) => {
      const on = state.choose.system === system ? "on" : "";
      return `<button class="${on}" data-act="choose-system:${system}">${system === "us" ? "US" : "ISO"}</button>`;
    })
    .join("");
  const unitButtons = DISPLAY_UNITS.map((unit) => {
    const on = state.choose.unit === unit ? "on" : "";
    return `<button class="${on}" data-act="choose-unit:${unit}">${unitLabel(unit)}</button>`;
  }).join("");
  return `
    <div class="choose">
      <h2>MODES</h2>
      <div class="group">DISPLAY</div>
      ${displayButtons}
      <div class="group">UNIT SYSTEM</div>
      ${systemButtons}
      <div class="group">ANGLE</div>
      ${["deg", "rad"].map((angle) => {
        const on = state.choose.angle === angle ? "on" : "";
        return `<button class="${on}" data-act="choose-angle:${angle}">${angle === "rad" ? "Radians" : "Degrees"}</button>`;
      }).join("")}
      <div class="group">LENGTH UNIT</div>
      ${unitButtons}
      <div class="group">SMALLEST FRACTION</div>
      ${denomButtons}
    </div>
  `;
}

function unitLabel(unit) {
  return unit === "ftin" ? "ft-in" : unit;
}

function renderPadKey(key) {
  const shifted = state.shift === "right" ? key.orange : state.shift === "left" ? key.left : "";
  const label = shifted || key.label;
  const classes = ["key"];
  if (key.act === "dead") classes.push("dead");
  if (key.light) classes.push("light-key");
  if (key.orangeKey) classes.push("orange-key");
  if (shifted) classes.push("menu-key");
  const orange = key.orange && !shifted ? `<span class="orange">${key.orange}</span>` : "";
  return `<button class="${classes.join(" ")}" data-act="${key.act}" aria-label="${escapeHtml(label)}">${orange}<span class="main">${escapeHtml(label)}</span></button>`;
}

function navKey(act, label, extra = "", orange = "") {
  const dead = act === "dead" ? "dead" : "";
  const mark = orange ? `<span class="orange">${orange}</span>` : "";
  return `<button class="key ${dead} ${extra}" data-act="${act}" aria-label="${label}">${mark}<span class="main">${label}</span></button>`;
}

function blankMenu() {
  return [
    { label: "", act: "noop" },
    { label: "", act: "noop" },
    { label: "", act: "noop" },
    { label: "", act: "noop" },
    { label: "", act: "noop" },
    { label: "", act: "noop" },
  ];
}

function visibleMenus() {
  if (state.choose) {
    return [
      [
        { label: "CANCL", act: "choose-cancel" },
        { label: "", act: "noop" },
        { label: "", act: "noop" },
        { label: "", act: "noop" },
        { label: "", act: "noop" },
        { label: "OK", act: "choose-ok" },
      ],
      blankMenu(),
    ];
  }
  if (state.wizard?.kind === "apps") return APPS;
  if (state.wizard?.kind === "degree") return POLY_DEGREE;
  if (state.wizard?.kind === "coeff") {
    return [
      menu([
        { label: "BACK", act: "wiz-back" },
        { label: "CANCL", act: "wiz-cancel" },
      ]),
      blankMenu(),
    ];
  }
  if (state.picker) return pickerMenus();
  if (state.extra) return EXTRA;
  return categoryMenus();
}

function categoryByLabel(label) {
  return CATEGORIES.find((item) => item.label === label) || CATEGORIES[0];
}

function categoryMenus() {
  const rows = categoryByLabel(state.category).rows;
  return [rows[state.categoryRow] || blankMenu(), rows[state.categoryRow + 1] || blankMenu()];
}

function pickerMenus() {
  const names = PICKER_PAGES[state.pickerPage] || PICKER_PAGES[0];
  const keys = names.map((name) => ({ label: name, act: name === "More" ? "pick:extra" : `pick:${name}` }));
  return [menu(keys.slice(0, 6)), menu(keys.slice(6, 12))];
}

function unary(name) {
  if (state.editing && !commitEntry()) return;
  if (!state.stack.length) {
    state.message = "Too few arguments";
    return;
  }
  const item = state.stack[0];
  if (Math.abs(item.imag || 0) > 1e-12) {
    state.message = "Real numbers only";
    return;
  }
  let result;
  if (name === "sqrt") result = squareRoot(item);
  else if (name === "square") result = raise(item, { value: 2, dim: { l: 0, m: 0, t: 0 } });
  else if (name === "recip") result = reciprocal(item);
  else if (name === "log") result = logarithm(item, 10);
  else if (name === "ln") result = logarithm(item, Math.E);
  else if (name === "exp10") result = exponential(item, 10);
  else if (name === "exp") result = exponential(item, Math.E);
  else if (item.dim.l || item.dim.m || item.dim.t) result = { ok: false, error: "Needs a plain number" };
  else result = trig(name, item.value, state.angle);
  if (!result.ok) {
    state.message = result.error;
    return;
  }
  state.stack[0] = { value: result.value, imag: result.imag || 0, dim: result.dim, unit: result.unit ?? null };
}

let lastKeyAt = 0;
let pendingBuzz = false;

function activateKey(act) {
  const now = performance.now();
  if (now - lastKeyAt < 40) return;
  lastKeyAt = now;
  pendingBuzz = !vibrate();
  press(act);
}

function vibrate() {
  if (!navigator.vibrate) return false;
  return navigator.vibrate(30) !== false;
}

function finishBuzz() {
  if (!pendingBuzz) return;
  pendingBuzz = false;
  vibrate();
}

function press(act) {
  if (act !== "shift-left" && act !== "shift-right") {
    const shift = state.shift;
    state.shift = null;
    if (shift === "right" && act === "del") {
      clearAll();
      state.message = "";
      render();
      return;
    }
    const rightShift = { sin: "asin", cos: "acos", tan: "atan", yx: "log", sqrt: "ln" };
    const leftShift = { sin: "sinh", cos: "cosh", tan: "tanh", yx: "exp10", sqrt: "exp" };
    const shifted = shift === "right" ? rightShift[act] : shift === "left" ? leftShift[act] : "";
    if (shifted) {
      unary(shifted);
      render();
      return;
    }
    if (shift && act !== "dead") {
      state.message = "No shifted function";
      render();
      return;
    }
  }

  if (state.choose && !act.startsWith("choose") && act !== "cancel" && act !== "enter") {
    render();
    return;
  }

  state.message = "";

  if (act === "choose-cancel" || (state.choose && act === "cancel")) {
    state.choose = null;
    render();
    return;
  }
  if (act === "choose-ok" || (state.choose && act === "enter")) {
    state.mode = state.choose.mode;
    state.denom = state.choose.denom;
    state.unit = state.choose.unit;
    state.system = state.choose.system;
    state.angle = state.choose.angle;
    state.choose = null;
    saveSettings();
    render();
    return;
  }
  if (act.startsWith("choose-mode:")) {
    state.choose.mode = act.slice("choose-mode:".length);
    render();
    return;
  }
  if (act.startsWith("choose-denom:")) {
    state.choose.denom = Number(act.slice("choose-denom:".length));
    render();
    return;
  }
  if (act.startsWith("choose-unit:")) {
    state.choose.unit = act.slice("choose-unit:".length);
    render();
    return;
  }
  if (act.startsWith("choose-system:")) {
    state.choose.system = act.slice("choose-system:".length);
    render();
    return;
  }
  if (act.startsWith("choose-angle:")) {
    state.choose.angle = act.slice("choose-angle:".length);
    render();
    return;
  }
  if (state.choose) {
    render();
    return;
  }

  if (state.wizard && !wizardKey(act)) {
    state.message = wizardMessage();
  } else if (act === "shift-left") {
    state.shift = state.shift === "left" ? null : "left";
  } else if (act === "shift-right") {
    state.shift = state.shift === "right" ? null : "right";
  } else if (act === "dead") {
    state.message = "Not yet";
  } else if (act === "noop") {
    /* blank menu key */
  } else if (act === "apps") {
    if (state.wizard) closeWizard();
    else openApps();
  } else if (act === "wiz-cancel") {
    closeWizard();
  } else if (act === "wiz-back") {
    wizardBack();
  } else if (act === "wiz-poly") {
    state.wizard = { kind: "degree" };
    state.message = "Degree?";
  } else if (act.startsWith("poly-deg:")) {
    const degree = Number(act.slice("poly-deg:".length));
    state.wizard = { kind: "coeff", degree, coeffs: [] };
    state.entry = "";
    state.cursor = 0;
    state.editing = false;
    state.message = coeffPrompt(state.wizard);
  } else if (act === "categories") {
    closeWizard();
    state.picker = !state.picker;
    state.pickerPage = 0;
    state.backToPicker = false;
    state.extra = false;
  } else if (act === "mode") {
    closeWizard();
    state.choose = { mode: state.mode, denom: state.denom, unit: state.unit, system: state.system, angle: state.angle };
  } else if (act.startsWith("pick:")) {
    const target = act.slice("pick:".length);
    state.picker = false;
    state.backToPicker = true;
    if (target === "extra") state.extra = true;
    else {
      state.extra = false;
      state.category = target;
      state.categoryRow = 0;
    }
  } else if (act === "next") {
    if (state.wizard) closeWizard();
    else if (state.picker) state.pickerPage = (state.pickerPage + 1) % PICKER_PAGES.length;
    else if (state.extra) {
      state.extra = false;
      state.backToPicker = false;
    } else shiftCategory(1);
  } else if (act === "prev") {
    if (state.wizard) wizardBack();
    else if (state.picker) {
      if (state.pickerPage > 0) state.pickerPage -= 1;
      else state.picker = false;
    } else if (state.extra) state.extra = false;
    else if (state.backToPicker && state.categoryRow === 0) {
      state.backToPicker = false;
      state.picker = true;
    } else shiftCategory(-1);
  } else if (act === "up") {
    if (state.wizard?.kind === "roots") moveRoot(-1);
    else scrollUnits(-1);
  } else if (act === "down") {
    if (state.wizard?.kind === "roots") moveRoot(1);
    else scrollUnits(1);
  } else if (act === "cancel") {
    state.editing = false;
    state.entry = "";
    state.cursor = 0;
  } else if (act === "enter") {
    if (state.wizard?.kind === "roots") placeRoot();
    else if (state.wizard?.kind === "coeff") acceptCoefficient();
    else if (state.wizard?.kind === "degree") acceptDegree();
    else enter();
  } else if (act === "del") {
    backspace();
  } else if (act === "drop") {
    drop();
  } else if (act === "swap") {
    swap();
  } else if (act === "clear") {
    clearAll();
  } else if (act === "chs") {
    if (state.wizard?.kind === "coeff" && !state.editing) insert("-");
    else changeSign();
  } else if (act === "add") {
    operate(add);
  } else if (act === "sub") {
    operate(sub);
  } else if (act === "mul") {
    operate(mul);
  } else if (act === "div") {
    operate(div);
  } else if (act === "toggle-display") {
    state.mode = state.mode === "fraction" ? "decimal" : "fraction";
    saveSettings();
  } else if (act.startsWith("display:")) {
    state.mode = act.slice("display:".length);
    saveSettings();
  } else if (act === "toggle-system") {
    state.system = state.system === "us" ? "iso" : "us";
    saveSettings();
  } else if (act === "toggle-angle") {
    state.angle = state.angle === "deg" ? "rad" : "deg";
    saveSettings();
  } else if (act === "sin" || act === "cos" || act === "tan" || act === "sqrt" || act === "recip" || act === "square") {
    unary(act);
  } else if (act === "yx") {
    operate(raise);
  } else if (act.startsWith("system:")) {
    state.system = act.slice("system:".length);
    saveSettings();
  } else if (act.startsWith("denom:")) {
    state.denom = Number(act.slice("denom:".length));
    state.mode = "fraction";
    saveSettings();
  } else if (act === "eex") {
    enterExponent();
  } else if (act.startsWith("unit:")) {
    insertUnit(act.slice("unit:".length));
  } else if (act === "foot") {
    insertUnit("'");
  } else if (act === "inch") {
    insertUnit('"');
  } else if (act === "slash") {
    insert("/");
  } else if (act === "hms") {
    showClock("hms");
  } else if (act === "clock") {
    showClock("clock");
  } else if (act === "colon") {
    insert(":");
  } else if (act === "space") {
    if (state.editing) insert(" ");
  } else if (act === "left") {
    if (state.editing) state.cursor = Math.max(0, state.cursor - 1);
  } else if (act === "right") {
    if (state.editing) state.cursor = Math.min(state.entry.length, state.cursor + 1);
  } else if (act.startsWith("digit:")) {
    insert(act.slice("digit:".length));
  }

  if (state.wizard && !state.message) state.message = wizardMessage();

  render();
}

function enter() {
  if (state.editing) {
    commitEntry();
    return;
  }
  if (!state.stack.length) return;
  state.stack.unshift({ ...state.stack[0] });
}

function commitEntry() {
  const parsed = parseInput(state.entry);
  if (!parsed.ok) {
    state.message = parsed.error;
    return false;
  }
  state.stack.unshift({ value: parsed.value, imag: parsed.imag || 0, dim: parsed.dim, unit: parsed.unit ?? null });
  state.entry = "";
  state.cursor = 0;
  state.editing = false;
  return true;
}

function operate(fn) {
  if (state.editing && !commitEntry()) return;
  if (state.stack.length < 2) {
    state.message = "Too few arguments";
    return;
  }
  const x = state.stack[0];
  const y = state.stack[1];
  const result = fn(y, x);
  if (!result.ok) {
    state.message = result.error;
    return;
  }
  state.stack.splice(0, 2, { value: result.value, imag: result.imag || 0, dim: result.dim, unit: result.unit ?? null });
}

function openApps() {
  state.wizard = { kind: "apps" };
  state.picker = false;
  state.extra = false;
  state.backToPicker = false;
  state.entry = "";
  state.cursor = 0;
  state.editing = false;
  state.message = "Choose an app";
}

function closeWizard() {
  if (!state.wizard) return;
  state.wizard = null;
  state.entry = "";
  state.cursor = 0;
  state.editing = false;
}

function wizardBack() {
  const wizard = state.wizard;
  if (!wizard) return;
  state.entry = "";
  state.cursor = 0;
  state.editing = false;
  if (wizard.kind === "coeff" && wizard.coeffs.length) {
    wizard.coeffs.pop();
    state.message = coeffPrompt(wizard);
    return;
  }
  if (wizard.kind === "roots" || wizard.kind === "coeff") {
    state.wizard = { kind: "degree" };
    state.message = "Degree?";
    return;
  }
  if (wizard.kind === "degree") {
    state.wizard = { kind: "apps" };
    state.message = "Choose an app";
    return;
  }
  closeWizard();
}

function wizardMessage() {
  if (state.wizard?.kind === "degree") return "Degree?";
  if (state.wizard?.kind === "coeff") return coeffPrompt(state.wizard);
  if (state.wizard?.kind === "roots") {
    const total = state.wizard.roots.length;
    if (total > VISIBLE_ROOTS) return `Root ${state.wizard.mark + 1} of ${total}, ENTER`;
    return "Up or down, then ENTER";
  }
  return "Choose an app";
}

function wizardKey(act) {
  if (act === "apps" || act === "prev" || act === "next" || act === "cancel" || act === "categories" || act === "mode" || act === "wiz-cancel" || act === "wiz-back" || act === "noop" || act === "dead") return true;
  if (state.wizard?.kind === "apps") return act === "wiz-poly";
  if (state.wizard?.kind === "degree") return act === "enter" || act === "del" || act === "left" || act === "right" || act === "chs" || act.startsWith("poly-deg:") || act.startsWith("digit:");
  if (state.wizard?.kind === "roots") return act === "up" || act === "down" || act === "enter";
  return act === "chs" || act === "del" || act === "enter" || act === "left" || act === "right" || act === "eex" || act.startsWith("digit:");
}

function scrollUnits(direction) {
  state.picker = false;
  state.extra = false;
  state.backToPicker = false;
  shiftCategory(direction);
  state.message = state.category;
}

function shiftCategory(direction) {
  const cat = categoryByLabel(state.category);
  const nextRow = state.categoryRow + direction * 2;
  if (nextRow >= 0 && nextRow < cat.rows.length) {
    state.categoryRow = nextRow;
    return;
  }
  const index = CATEGORIES.findIndex((item) => item.label === cat.label);
  const neighbor = CATEGORIES[(index + direction + CATEGORIES.length) % CATEGORIES.length];
  state.category = neighbor.label;
  state.categoryRow = direction < 0 && neighbor.rows.length > 2 ? neighbor.rows.length - (neighbor.rows.length % 2 || 2) : 0;
  if (state.categoryRow >= neighbor.rows.length) state.categoryRow = 0;
  state.backToPicker = false;
}

function moveRoot(delta) {
  const wizard = state.wizard;
  if (!wizard || wizard.kind !== "roots" || !wizard.roots.length) return;
  wizard.mark = (wizard.mark + delta + wizard.roots.length) % wizard.roots.length;
}

function placeRoot() {
  const wizard = state.wizard;
  const root = wizard.roots[wizard.mark];
  state.stack.unshift({ value: root.re, imag: root.im || 0, dim: { l: 0, m: 0, t: 0 }, unit: null });
  state.wizard = null;
  state.entry = "";
  state.cursor = 0;
  state.editing = false;
  state.message = "";
}

function acceptDegree() {
  if (!state.editing) {
    state.message = "Degree?";
    return;
  }
  const parsed = parseInput(state.entry);
  const degree = parsed.ok ? parsed.value : NaN;
  if (!parsed.ok || parsed.dim.l || parsed.dim.m || parsed.dim.t || !Number.isInteger(degree) || degree < 2 || degree > 8) {
    state.message = "Degree 2 to 8";
    return;
  }
  state.entry = "";
  state.cursor = 0;
  state.editing = false;
  state.wizard = { kind: "coeff", degree, coeffs: [] };
  state.message = coeffPrompt(state.wizard);
}

function coeffPrompt(wizard) {
  if (wizard.degree === 2) return "a x^2 + b x + c = 0";
  if (wizard.degree === 3) return "a x^3 + b x^2 + c x + d = 0";
  return `Degree ${wizard.degree}`;
}

function acceptCoefficient() {
  const wizard = state.wizard;
  if (!state.editing) {
    state.message = coeffPrompt(wizard);
    return;
  }
  const parsed = parseInput(state.entry);
  if (!parsed.ok) {
    state.message = parsed.error;
    return;
  }
  if (parsed.dim.l || parsed.dim.m || parsed.dim.t || Math.abs(parsed.imag || 0) > 1e-12) {
    state.message = "Coefficients must be plain numbers";
    return;
  }
  wizard.coeffs.push(parsed.value);
  state.entry = "";
  state.cursor = 0;
  state.editing = false;
  if (wizard.coeffs.length <= wizard.degree) {
    state.message = coeffPrompt(wizard);
    return;
  }
  const solved = solvePolynomial(wizard.coeffs);
  if (!solved.ok) {
    state.wizard = { kind: "degree" };
    state.message = solved.error;
    return;
  }
  state.wizard = { kind: "roots", roots: solved.roots, mark: 0 };
  state.message = wizardMessage();
}

function backspace() {
  if (state.editing) {
    if (state.cursor > 0) {
      state.entry = state.entry.slice(0, state.cursor - 1) + state.entry.slice(state.cursor);
      state.cursor -= 1;
    }
    if (!state.entry) state.editing = false;
    return;
  }
  if (state.wizard) return;
  drop();
}

function drop() {
  if (!state.stack.length) {
    state.message = "Too few arguments";
    return;
  }
  state.stack.shift();
}

function swap() {
  if (state.stack.length < 2) {
    state.message = "Too few arguments";
    return;
  }
  const first = state.stack[0];
  state.stack[0] = state.stack[1];
  state.stack[1] = first;
}

function clearAll() {
  state.stack = [];
  state.entry = "";
  state.cursor = 0;
  state.editing = false;
}

function enterExponent() {
  if (!state.editing || !/\d/.test(state.entry)) {
    state.message = "Enter a number first";
    return;
  }
  const text = state.entry.trim();
  if (/[e^][+-]?\d*$/i.test(text)) {
    state.message = "Power already started";
    return;
  }
  if (hasTrailingUnit(text)) {
    appendMark("^");
    return;
  }
  if (/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(text)) {
    appendMark("E");
    return;
  }
  state.message = "EEX follows a number or a unit";
}

function insertUnit(unit) {
  if (!state.editing) {
    convertUnit(unit);
    return;
  }
  if (unit === "ftin") {
    state.message = "Enter the length, then ft-in";
    return;
  }
  if (!/\d/.test(state.entry)) {
    state.message = "Enter a number first";
    return;
  }
  if (/\^/.test(state.entry) || /e[+-]?$/i.test(state.entry.trim())) {
    state.message = "Finish the power first";
    return;
  }
  if ((unit === "d" || unit === "hr" || unit === "min" || unit === "s") && /\d\s*$/.test(state.entry) && /(?:\bd\b|\bhr\b|\bmin\b|\bs\b)/.test(state.entry)) {
    state.entry = `${state.entry.trimEnd()} ${unit}`;
    state.cursor = state.entry.length;
    return;
  }
  if ((unit === '"' || unit === "in") && hasOpenFeet(state.entry)) {
    const body = state.entry.trimEnd();
    if (unit === '"') state.entry = body.endsWith('"') ? body : `${body}"`;
    else state.entry = /\bin$/i.test(body) ? body : `${body} in`;
    state.cursor = state.entry.length;
    return;
  }
  const replaced = stripTrailingUnit(state.entry);
  const spacer = replaced.length && !/\s$/.test(replaced) && unit !== "'" && unit !== '"' ? " " : "";
  state.entry = `${replaced}${spacer}${unit}`;
  state.cursor = state.entry.length;
}

function hasOpenFeet(text) {
  return /(?:\d\s*'|\b(?:ft|feet|foot)\b)/i.test(text) && !text.includes('"') && !/\bin\b/i.test(text);
}

function showClock(unit) {
  if (state.editing) {
    state.message = "Press ENTER first";
    return;
  }
  convertUnit(unit);
}

function convertUnit(unit) {
  if (!state.stack.length) {
    state.message = "Nothing on the stack";
    return;
  }
  const item = state.stack[0];
  const target = convertTarget(unit);
  if (!target) {
    state.message = unitRejectMessage(unit);
    return;
  }
  if (unitMatches(item.dim, target)) {
    state.stack[0] = { ...item, unit: target };
    return;
  }
  const flipped = reciprocal(item);
  if (flipped.ok && unitMatches(flipped.dim, target)) {
    state.stack[0] = { value: flipped.value, imag: flipped.imag || 0, dim: flipped.dim, unit: target };
    return;
  }
  state.message = unitRejectMessage(target);
}

function appendMark(mark) {
  state.entry = `${state.entry.trimEnd()}${mark}`;
  state.cursor = state.entry.length;
  state.editing = true;
}

function changeSign() {
  if (state.editing) {
    const power = state.entry.match(/^(.*[e^])([+-]?)(\d*)$/i);
    if (power && state.cursor === state.entry.length) {
      state.entry = `${power[1]}${power[2] === "-" ? "" : "-"}${power[3]}`;
      state.cursor = state.entry.length;
      return;
    }
    if (state.entry.startsWith("-")) {
      state.entry = state.entry.slice(1);
      state.cursor = Math.max(0, state.cursor - 1);
    } else {
      state.entry = `-${state.entry}`;
      state.cursor += 1;
    }
    return;
  }
  if (!state.stack.length) {
    insert("-");
    return;
  }
  state.stack[0] = { ...state.stack[0], value: -state.stack[0].value, imag: -(state.stack[0].imag || 0) };
}

function insert(character) {
  if (!state.editing) {
    state.editing = true;
    state.entry = "";
    state.cursor = 0;
  }
  state.entry = state.entry.slice(0, state.cursor) + character + state.entry.slice(state.cursor);
  state.cursor += character.length;
}

function onKeyDown(event) {
  const key = event.key;
  if (key === "Enter") {
    event.preventDefault();
    press("enter");
  } else if (key === "Backspace") {
    event.preventDefault();
    press("del");
  } else if (key === "Escape") {
    press("cancel");
  } else if (key === "ArrowLeft") {
    press("left");
  } else if (key === "ArrowRight") {
    press("right");
  } else if (key === "ArrowUp") {
    press("up");
  } else if (key === "ArrowDown") {
    press("down");
  } else if (/^[0-9.]$/.test(key)) {
    press(`digit:${key}`);
  } else if (key === "+") {
    press("add");
  } else if (key === "-") {
    press("sub");
  } else if (key === "*") {
    press("mul");
  } else if (key === "/") {
    if (state.editing) press("slash");
    else press("div");
  } else if (key === "e" || key === "E") {
    press("eex");
  } else if (key === "'") {
    press("foot");
  } else if (key === '"') {
    press("inch");
  } else if (key === " ") {
    event.preventDefault();
    press("space");
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
