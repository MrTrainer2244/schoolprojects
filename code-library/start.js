/* Loaded first by each library. Holds the page list and the helpers used to draw diagrams. */
const PAGES = [];
const LIBRARY = { level: "", root: "", home: "",
  hint: "Try “average”, “link” or “while”",
  useTitle: "Using this in your assignment",
  use: "Your teacher will tell you what you can use during the assignment." };
function page(area, details) { PAGES.push(Object.assign({ area: area }, details)); }

/* Diagrams: drawing(width, height, "description", [parts]) */
const svgText = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const label = (x, y, text, anchor) => `<text x="${x}" y="${y}" style="text-anchor:${anchor || "middle"}">${svgText(text)}</text>`;
const box = (x, y, w, h, text) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>` + label(x + w / 2, y + h / 2 + 5, text);
const line = (points, arrow) => `<polyline points="${points}"${arrow ? ' marker-end="url(#arrow)"' : ""}/>`;
const oval = (x, y, w, h, text) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${h / 2}"/>` + label(x, y + 5, text);
const person = (x, y, name) => `<circle cx="${x}" cy="${y}" r="12"/>` + line(`${x},${y + 12} ${x},${y + 45}`) + line(`${x - 20},${y + 24} ${x + 20},${y + 24}`) + line(`${x - 16},${y + 72} ${x},${y + 45} ${x + 16},${y + 72}`) + label(x, y + 94, name);
const classBox = (x, y, w, name, fields, methods) => {
  const a = y + 32, b = a + fields.length * 21 + 10, c = b + methods.length * 21 + 10;
  const list = (t, top) => t.map((f, i) => label(x + 10, top + 20 + i * 21, f, "start")).join("");
  return `<rect x="${x}" y="${y}" width="${w}" height="${c - y}"/>` + line(`${x},${a} ${x + w},${a}`) + line(`${x},${b} ${x + w},${b}`) + `<text x="${x + w / 2}" y="${y + 21}" style="font-weight:700;text-anchor:middle">${svgText(name)}</text>` + list(fields, a) + list(methods, b);
};
const drawing = (w, h, about, parts) => `<div class="drawbox"><svg class="diagram drawn" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${about}"><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" class="head"/></marker></defs>${parts.join("")}</svg></div>`;
