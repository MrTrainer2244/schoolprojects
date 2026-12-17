/* Runs all three code libraries. You should not need to change this file to add or edit pages. */
"use strict";
const AREAS = { software: "Software", web: "Web" };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rich = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const $ = (sel, root) => (root || document).querySelector(sel);
const SITE = LIBRARY.level + " code library", LIB = LIBRARY.root + "lib/";
$("#app").innerHTML = `<a class="skip" href="#content" id="skip">Skip to content</a>
<header class="top"><a class="name" href="#home">${SITE}</a>
<nav aria-label="Areas">${Object.keys(AREAS).map(a => `<a href="#${a}" data-area="${a}">${AREAS[a]}</a>`).join("")}<a href="${LIBRARY.home}">All resources</a></nav></header>
<main id="content" tabindex="-1"></main>`;
const content = $("#content");
let stopRunning = null;

/* ---------- Colouring code ---------- */
const RULES = {
  py: [["m", /#.*/y], ["s", /"[^"\n]*"|'[^'\n]*'/y], ["k", /\b(?:if|elif|else|while|for|in|and|or|not|import|from|def|return|class|global|super|None|True|False|print|input|int|float|str|len|range|round)\b/y], ["", /\w+/y]],
  sql: [["m", /--.*/y], ["s", /"[^"]*"|'[^']*'/y], ["k", /\b(?:SELECT|FROM|WHERE|AND|OR|NOT|IN|BETWEEN|ORDER|GROUP|BY|ASC|DESC|AS|INSERT|INTO|VALUES|UPDATE|SET|DELETE|MAX|MIN|AVG|COUNT|SUM)\b/y], ["", /\w+/y]],
  php: [["m", /\/\/.*|<!DOCTYPE[^>]*>/y], ["t", /<\?php|\?>|<\/?[a-z][a-z0-9]*|\/?>/y], ["s", /"[^"]*"|'[^'\n]*'/y], ["k", /\b(?:if|else|while|for|echo|or|die|function|return|mysqli_\w+|session_\w+)\b/y], ["", /\$?\w+/y]],
  html: [["m", /<!DOCTYPE[^>]*>/y], ["s", /"[^"]*"/y], ["t", /<\/?[a-z][a-z0-9]*|\/?>/y], ["", /\w+/y]],
  css: [["t", /[#.]?[\w-]+(?=\s*\{)/y], ["k", /[\w-]+(?=\s*:)/y], ["s", /:[^;}]+/y], ["", /[\w-]+/y]]
};
function colour(line, lang) {
  let out = "", i = 0;
  while (i < line.length) {
    let hit = null;
    for (const [cls, re] of RULES[lang]) {
      re.lastIndex = i;
      const m = re.exec(line);
      if (m && m[0]) { hit = [cls, m[0]]; break; }
    }
    if (!hit) { out += esc(line[i++]); continue; }
    out += hit[0] ? `<span class="${hit[0]}">${esc(hit[1])}</span>` : esc(hit[1]);
    i += hit[1].length;
  }
  return out;
}
function marked(code, notes, lang) {
  const byLine = new Map(notes || []);
  return `<div class="marked">` + code.split("\n").map((line, i) => {
    const note = byLine.get(i + 1), indent = line.match(/^\s*/)[0];
    const text = colour(line.slice(indent.length), lang);
    return `<div class="row${note ? " has" : ""}"><span class="n" aria-hidden="true">${i + 1}</span><span class="c">${indent}${note ? `<mark>${text}</mark>` : text}</span>${note ? `<span class="note">${rich(note)}</span>` : ""}</div>`;
  }).join("") + `</div>`;
}
const fileBlock = (name, code, notes, lang) =>
  `<div class="filebar"><b>${name}</b><button type="button" data-copy="${esc(code)}">Copy code</button></div>${marked(code, notes, lang)}`;

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select();
    const ok = document.execCommand("copy"); t.remove(); return ok;
  }
}
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-copy]"); if (!b) return;
  b.textContent = await copyText(b.dataset.copy) ? "Copied" : "Select the code and press Ctrl+C";
  setTimeout(() => { b.textContent = "Copy code"; }, 1800);
});

/* ---------- Editor ---------- */
function editor(label, code) {
  const wrap = document.createElement("div");
  wrap.className = "pane";
  const id = "ed" + Math.random().toString(36).slice(2, 8);
  wrap.innerHTML = `<label for="${id}">${label}</label><div class="ed"><pre class="nums" aria-hidden="true"></pre><textarea id="${id}" aria-description="Tab adds an indent. Press Escape, then Tab, to move on." spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"></textarea></div>`;
  const ta = $("textarea", wrap), nums = $(".nums", wrap);
  const number = () => { nums.textContent = ta.value.split("\n").map((_, i) => i + 1).join("\n"); };
  const changed = () => ta.dispatchEvent(new Event("input"));
  let letTabOut = false;
  ta.value = code; ta.rows = Math.min(24, code.split("\n").length + 2); number();
  ta.addEventListener("input", number);
  ta.addEventListener("scroll", () => { nums.scrollTop = ta.scrollTop; });
  ta.addEventListener("keydown", e => {
    if (e.key === "Escape") { letTabOut = true; return; }
    if (e.key === "Tab" && !e.shiftKey && !letTabOut) {
      e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); changed();
    } else if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.isComposing) {
      e.preventDefault();
      const before = ta.value.slice(0, ta.selectionStart).split("\n").pop();
      const extra = /:\s*$/.test(before) ? "    " : "";
      ta.setRangeText("\n" + before.match(/^\s*/)[0] + extra, ta.selectionStart, ta.selectionEnd, "end"); changed();
    }
    if (e.key !== "Tab" && e.key !== "Shift") letTabOut = false;
  });
  return { el: wrap, get: () => ta.value, set: v => { ta.value = v; changed(); }, ta };
}
function button(text, cls, fn) {
  const b = document.createElement("button"); b.type = "button"; b.textContent = text; b.className = cls; b.onclick = fn; return b;
}

/* ---------- Running Python ---------- */
let skulpt = null;
const load = src => new Promise((ok, bad) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad; document.head.append(s); });
/* Records: the Python used here has no dataclasses module, so a record's fields are turned into a constructor.
   Every line stays where it was, so line numbers in error messages still match. */
function prepare(code) {
  const lines = code.replace(/^from dataclasses import dataclass[ \t]*$/gm, "").split("\n");
  lines.forEach((text, i) => {
    if (!/^@dataclass\s*$/.test(text)) return;
    const name = (lines[i + 1] || "").match(/^class\s+(\w+)/); if (!name) return;
    const at = [];
    for (let n = i + 2; n < lines.length && /^\s+\w+\s*:|^\s*(#.*)?$/.test(lines[n]); n++) {
      const f = lines[n].match(/^(\s+)(\w+)\s*:\s*\w+\s*(?:=\s*([^#]+))?/); if (f) at.push({ n, pad: f[1], f: f[2], v: f[3] && f[3].trim() });
    }
    if (!at.length) return;
    lines[i] = ""; at.forEach(a => { lines[a.n] = ""; });
    lines[at[0].n] = `${at[0].pad}def __init__(self, ${at.map(a => a.f + (a.v ? "=" + a.v : "")).join(", ")}): ${at.map(a => `self.${a.f} = ${a.f}`).join("; ")}`;
    if (at[1]) lines[at[1].n] = `${at[0].pad}def __repr__(self): return "${name[1]}(" + ${at.map(a => `"${a.f}=" + repr(self.${a.f})`).join(' + ", " + ')} + ")"`;
  });
  return lines.join("\n");
}

/* ---------- Practice database ---------- */
let sqlReady = null, db = null;
const loadSql = () => sqlReady || (sqlReady = load(LIB + "sql.js").then(() => initSqlJs()).catch(e => { sqlReady = null; throw e; }));
async function freshDatabase(setup) { const S = await loadSql(); if (db) db.close(); db = new S.Database(); db.run(setup); }
function runSql(sql, params) {
  try {
    const out = { rows: [] }, st = db.prepare(sql.replace(/%s/g, "?"));
    st.bind(params || []);
    while (st.step()) out.rows.push(st.get());
    out.cols = st.getColumnNames(); st.free(); out.changes = out.cols.length ? out.rows.length : db.getRowsModified();
    return out;
  } catch (e) { return { error: String(e.message || e) }; }
}
window.runSql = runSql;
const SQL_MODULES = {
  "src/lib/mysql/__init__.py": "",
  "src/lib/mysql/connector.py": `import _practice
class Cursor:
    def __init__(self):
        self.rows = []
        self.rowcount = -1
        self.at = 0
    def execute(self, query, values=()):
        self.rows, self.rowcount = _practice.run(query, list(values))
        self.at = 0
    def fetchall(self):
        left = self.rows[self.at:]
        self.at = len(self.rows)
        return [tuple(row) for row in left]
    def fetchone(self):
        if self.at >= len(self.rows):
            return None
        self.at = self.at + 1
        return tuple(self.rows[self.at - 1])
    def close(self):
        pass
class Connection:
    def cursor(self):
        return Cursor()
    def commit(self):
        pass
    def close(self):
        pass
def connect(host="", user="", password="", database=""):
    return Connection()
`,
  "src/lib/_practice.js": `var $builtinmodule = function () { return { run: new Sk.builtin.func(function (q, v) {
    var r = window.runSql(Sk.ffi.remapToJs(q), Sk.ffi.remapToJs(v));
    if (r.error) throw new Sk.builtin.RuntimeError("Problem with the SQL: " + r.error);
    return Sk.ffi.remapToPy([r.rows, r.changes]); }) }; };`
};

const loadPython = () => skulpt || (skulpt = load(LIB + "skulpt.min.js").then(() => load(LIB + "skulpt-stdlib.js")).catch(e => { skulpt = null; throw e; }));
const TIPS = [
  [/SyntaxError|IndentationError|TokenError/, "Check this line and the one above for a missing colon, bracket, quote mark or indent."],
  [/NameError/, "Python does not know this name. Check the spelling and capital letters, and that it has a value before you use it. Text needs quote marks."],
  [/ValueError/, "The value typed in could not be changed to a number."],
  [/IndexError/, "The index is too big for the array. Remember that indexes start at 0."],
  [/IOError|FileNotFoundError|OSError/, "Python cannot find this file. Check the spelling, and include the ending, such as .csv."],
  [/AttributeError/, "Nothing in this object or record has that name. Check the spelling and capital letters, and whether it is private."],
  [/UnboundLocalError/, "This variable is local to the sub-program and has no value yet. Pass the value in as a parameter."],
  [/TypeError.*(argument|takes)/, "The call and the definition do not have the same number of parameters."],
  [/Problem with the SQL/, "Check the spelling of table and field names, and that text values are in quotes."],
  [/TypeError/, "Two types do not work together here. You may need int(), float() or str()."],
  [/ZeroDivisionError/, "A number cannot be divided by zero."]
];
const makeTable = r => r.rows.length ? `<table><thead><tr>${r.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${r.rows.map(x => `<tr>${x.map(v => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : "<p>No rows match.</p>";
function pythonRunner(code, p) {
  const files = (p && p.files) || {}, writes = (p && p.writes) || [];
  const box = document.createElement("div"); box.className = "try";
  const ed = editor("Your code", code);
  const out = document.createElement("div"); out.className = "pane";
  out.innerHTML = `<span class="lab">Output</span><div class="console" role="log" aria-label="Output"><span class="hint">Select Run to see what this does.</span></div>`;
  const con = $(".console", out), btns = document.createElement("div"); btns.className = "btns";
  let token = 0, useFiles = () => {};
  const add = (text, cls) => { const s = document.createElement("span"); if (cls) s.className = cls; s.textContent = text; con.append(s); };
  const finish = () => { run.disabled = false; stop.disabled = true; };
  const halt = quiet => {
    if (stop.disabled) return; token++; finish();
    const i = $("input", con); if (i) i.remove();
    if (!quiet) add("\nStopped.", "hint");
  };
  const run = button("Run", "go", async () => {
    if (stopRunning) stopRunning();
    const mine = ++token, dead = () => mine !== token;
    run.disabled = true; stop.disabled = false; stopRunning = () => halt(true); con.textContent = "";
    useFiles();
    try { await loadPython(); if (p && p.setup) await freshDatabase(p.setup); } catch (e) {
      if (!dead()) { add("Python could not load. Check that the lib folder was uploaded along with the other files.", "err"); finish(); } return;
    }
    if (dead()) return;
    let shown = 0;
    Sk.configure({
      __future__: Sk.python3,
      output: t => { if (dead()) return; shown += t.length; if (shown > 60000) { add("\nStopped: too much output. Does your loop ever end?", "err"); token++; finish(); return; } add(t); },
      nonreadopen: true,
      fileopen: f => { const t = document.getElementById(f.name); if (t && t.dataset.file && /^w/.test(Sk.ffi.remapToJs(f.mode))) t.value = ""; },
      filewrite: (f, text) => { const t = document.getElementById(f.name); if (t && t.dataset.file) { t.value += Sk.ffi.remapToJs(text); t.dispatchEvent(new Event("input")); } },
      read: f => { if (f in SQL_MODULES) return SQL_MODULES[f]; if (!Sk.builtinFiles || Sk.builtinFiles.files[f] === undefined) throw "File not found: " + f; return Sk.builtinFiles.files[f]; },
      inputfunTakesPrompt: true,
      inputfun: prompt => new Promise(ok => {
        add(prompt || "");
        const i = document.createElement("input"); i.setAttribute("aria-label", prompt || "Input"); i.autocomplete = "off"; i.spellcheck = false;
        i.onkeydown = e => { if (e.key !== "Enter") return; const v = i.value; i.remove(); add(v + "\n", "typed"); ok(v); };
        con.append(i); i.focus({ preventScroll: true });
      }),
      yieldLimit: 100, execLimit: null, killableWhile: true, killableFor: true
    });
    try {
      await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody("<stdin>", false, prepare(ed.get()), true), {
        "*": () => { if (dead()) throw "stopped"; }
      });
      if (!dead()) { if (!con.textContent) add("The program ran, but it did not display anything.", "hint"); finish(); }
    } catch (e) {
      if (dead()) return;
      const msg = String(e).replace(/ of <stdin>|<stdin>/g, "").replace("bad input on", "invalid syntax on");
      add("\n" + msg, "err");
      const tip = TIPS.find(t => t[0].test(msg)); if (tip) add(tip[1], "tip");
      finish();
    }
  });
  const stop = button("Stop", "", () => halt()); stop.disabled = true;
  btns.append(run, stop, button("Reset code", "", () => { halt(true); ed.set(code); con.innerHTML = `<span class="hint">Select Run to see what this does.</span>`; }));
  ed.ta.addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !run.disabled) run.click(); });
  ed.el.append(btns); box.append(ed.el, out);
  const panes = Object.keys(files).concat(writes).map(name => {
    const f = editor(name in files ? name : name + " (written by your program)", files[name] || "");
    f.name = name; if (writes.includes(name)) { f.ta.readOnly = true; f.ta.rows = 5; } return f;
  });
  if (!panes.length) return box;
  useFiles = () => {
    document.querySelectorAll("[data-file]").forEach(t => { if (t.id === t.dataset.file) t.removeAttribute("id"); });
    panes.forEach(f => {
      f.ta.dataset.file = f.name; f.ta.setAttribute("aria-label", f.name); f.ta.id = f.name;
      if (writes.includes(f.name)) f.set(""); else if (f.get() && !f.get().endsWith("\n")) f.set(f.get() + "\n");
    });
  };
  const g = document.createElement("div"), both = document.createElement("div");
  g.className = "try datafiles"; g.append(...panes.map(f => f.el)); both.append(box, g);
  return both;
}

/* ---------- Running SQL ---------- */
function sqlRunner(p) {
  const box = document.createElement("div"); box.className = "try";
  const ed = editor("Your SQL", p.sql), out = document.createElement("div"); out.className = "pane";
  out.innerHTML = `<span class="lab">Result</span><div class="sqlout" role="status"></div>`;
  const res = $(".sqlout", out), btns = document.createElement("div"); btns.className = "btns";
  const whole = () => makeTable(runSql("SELECT * FROM " + p.table));
  const start = async () => { await freshDatabase(p.setup); res.innerHTML = `<p>The ${esc(p.table)} table before you run anything:</p>` + whole(); };
  const broken = () => { res.innerHTML = `<p>The database could not load. Check that the lib folder is in place.</p>`; };
  btns.append(button("Run", "go", async () => {
    try { await freshDatabase(p.setup); } catch (e) { return broken(); }
    let h = "", changed = false;
    for (const q of ed.get().replace(/--.*$/gm, "").split(";").map(x => x.trim()).filter(Boolean)) {
      const r = runSql(q);
      if (r.error) { h += `<p><b>Problem with the SQL:</b> ${esc(r.error)}</p>`; break; }
      if (r.cols.length) h += makeTable(r); else { changed = true; h += `<p>${r.changes} ${r.changes === 1 ? "row" : "rows"} changed.</p>`; }
    }
    if (changed) h += `<p>The ${esc(p.table)} table now:</p>` + whole();
    res.innerHTML = h || "<p>There is no SQL to run.</p>";
  }), button("Reset", "", () => { ed.set(p.sql); start().catch(broken); }));
  ed.el.append(btns); box.append(ed.el, out); start().catch(broken);
  return box;
}

/* ---------- Previewing web pages ---------- */
function buildPage(html, css) {
  let page = html.replace(/<link\b[^>]*>/gi, tag =>
    css != null && /rel\s*=\s*["']?stylesheet["'\s>]/i.test(tag) && /href\s*=\s*["']?styles\.css["'\s>]/i.test(tag) ? `<style>\n${css}\n</style>` : "");
  page = page.replace(/(["'])([\w-]+\.(?:jpg|png|mp3|mp4))\1/g, (all, q, file) => Object.hasOwn(MEDIA, file) ? q + MEDIA[file] + q : all);
  return page + `<script>addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a");if(!a)return;e.preventDefault();parent.postMessage({link:a.getAttribute("href")},"*")},true);addEventListener("submit",e=>{e.preventDefault();parent.postMessage({form:1},"*")},true)<\/script>`;
}
function webRunner(p) {
  const box = document.createElement("div"); box.className = "try";
  const files = document.createElement("div"); files.className = "files";
  const h = editor(p.css != null ? "index.html" : "HTML", p.html), c = p.css != null ? editor("styles.css", p.css) : null;
  files.append(h.el); if (c) files.append(c.el);
  const out = document.createElement("div"); out.className = "pane";
  out.innerHTML = `<span class="lab">Preview</span><div class="win"><div class="tab"><span></span></div><iframe sandbox="allow-scripts allow-forms" title="Preview of your page"></iframe></div><p class="says" role="status"></p>`;
  const frame = $("iframe", out), says = $(".says", out);
  const show = () => {
    const html = h.get(), t = html.match(/<title>([^<]*)<\/title>/i);
    $(".tab span", out).textContent = t && t[1].trim() ? t[1].trim() : "No title";
    frame.srcdoc = buildPage(html, c ? c.get() : null); says.textContent = "";
  };
  let timer; const later = () => { clearTimeout(timer); timer = setTimeout(show, 350); };
  h.ta.addEventListener("input", later); if (c) c.ta.addEventListener("input", later);
  const heard = e => {
    if (!frame.isConnected) return removeEventListener("message", heard);
    if (e.source !== frame.contentWindow || !e.data) return;
    if (e.data.form) { says.textContent = "The form passed every check and would now be sent."; return; }
    if (!("link" in e.data)) return;
    const l = e.data.link;
    says.textContent = !l ? "This link has no address. Add an href." : /^https?:\/\//i.test(l) ? `External link: this would open ${l}` : /^www\./i.test(l) ? `Add https:// to the start, or the browser will look for a file called ${l}` : `Internal link: this would open your page ${l}`;
  };
  addEventListener("message", heard);
  const btns = document.createElement("div"); btns.className = "btns";
  btns.append(button("Reset code", "", () => { h.set(p.html); if (c) c.set(p.css); }));
  files.append(btns); box.append(files, out); show();
  if (p.widths) {
    const win = $(".win", out), bar = document.createElement("div"); bar.className = "btns"; let wide = p.widths[0];
    const fit = () => { const k = Math.min(1, win.clientWidth / wide), h = win.clientHeight - 40; frame.style.cssText = `width:${wide}px;flex:none;height:${Math.round(h / k)}px;transform:scale(${k});transform-origin:0 0;margin-bottom:${Math.round(h - h / k)}px`; };
    p.widths.forEach(w => bar.append(button(w + "px wide", "", e => { wide = w; bar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === e.currentTarget)); fit(); })));
    bar.firstChild.setAttribute("aria-pressed", "true"); out.append(bar); win.style.height = "28rem"; win.style.flex = "none"; new ResizeObserver(fit).observe(win);
  }
  return box;
}

/* ---------- Pages ---------- */
const groupsOf = list => { const g = new Map(); list.forEach(p => g.has(p.group) ? g.get(p.group).push(p) : g.set(p.group, [p])); return [...g]; };
const links = (list, now) => `<ul>${list.map(p => `<li><a href="#${p.id}"${p.id === now ? ' aria-current="page"' : ""}>${esc(p.title)}</a></li>`).join("")}</ul>`;

function home(only) {
  document.title = (only ? AREAS[only] + " | " : "") + SITE;
  content.className = "home";
  content.innerHTML = `<h1>What do you need your code to do?</h1>
    <label class="find"><span>Search for a word or an idea</span><input type="search" autocomplete="off" placeholder="${LIBRARY.hint}"></label>
    <p class="found" role="status"></p><div class="areas"></div>
    <section class="rules"><h2>${LIBRARY.useTitle}</h2>
    <p>These are general examples to learn from and adapt. You still have to work out which ideas your task needs, and all the work you hand in must be your own.</p>
    <p>${LIBRARY.use} Code you type here is not saved, so do your real work in your usual software.</p></section>`;
  const box = $("input", content), areas = $(".areas", content);
  const draw = () => {
    const q = box.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const pool = PAGES.filter(p => !only || p.area === only);
    const hits = pool.filter(p => { const t = `${p.title} ${p.group} ${p.words} ${p.intro}`.toLowerCase(); return q.every(w => t.includes(w)); });
    const shown = Object.keys(AREAS).filter(a => hits.some(p => p.area === a));
    areas.className = "areas" + (shown.length > 1 ? " two" : "");
    areas.innerHTML = shown.map(a => `<section class="area ${a}"><h2>${AREAS[a]}</h2>${groupsOf(hits.filter(p => p.area === a)).map(([g, l]) => `<div class="group"><h3>${g}</h3>${links(l)}</div>`).join("")}</section>`).join("");
    $(".found", content).textContent = !q.length ? "" : hits.length ? `${hits.length} ${hits.length === 1 ? "page" : "pages"} found` : "Nothing found. Try one shorter word, such as “loop” or “image”.";
  };
  box.addEventListener("input", draw); draw();
}

function topic(p) {
  const list = PAGES.filter(x => x.area === p.area), i = list.indexOf(p), web = p.area === "web";
  document.title = p.title + " | " + SITE;
  content.className = "topic";
  const code = p.html || p.code || p.sql;
  let s = "";
  if (p.guide) s += p.guide;
  if (code) {
    if (!p.guide) s += `<h2>The code</h2>`;
    s += p.sql ? fileBlock("SQL", p.sql, p.notes, "sql") : p.html ? fileBlock(p.css != null ? "index.html" : "HTML", p.html, p.notes, "html") + (p.css != null ? fileBlock("styles.css", p.css, p.cssNotes, "css") : "") : fileBlock("Python", p.code, p.notes, "py");
  }
  if (p.blocks && !p.guide) s += `<h2>The code</h2>`;
  (p.blocks || []).forEach(b => { s += fileBlock(b.name, b.code, b.notes, b.lang); });
  const saved = typeof RESULTS !== "undefined" && RESULTS[p.id];
  if (saved) s += `<section class="tryit"><h2>What the visitor sees</h2><p>${rich(p.shows)} PHP runs on a web server, so this is a saved result. To change the code, copy it to your own server, such as XAMPP.</p><div class="win saved"><iframe sandbox title="Saved result" srcdoc="${esc(saved)}"></iframe></div></section>`;
  if (p.guideAfter) s += p.guideAfter;
  if (code) s += `<section class="tryit" data-main><h2>Run it and change it</h2></section>`;
  (p.more || []).forEach((m, n) => { s += `<section class="tryit" data-more="${n}"><h2>${esc(m.title)}</h2><p>${rich(m.text)}</p></section>`; });
  s += `<h2>Watch out</h2><ul class="watch">${p.watch.map(w => `<li>${rich(w)}</li>`).join("")}</ul>`;
  const lang = p.answerFile || (p.sql ? "sql" : web ? "html" : "py");
  s += `<section class="task"><h2>Now try this</h2><p>${rich(p.task)}</p><details><summary>${p.answer ? "Show one way to do it" : "Show an answer"}</summary>${p.answer ? fileBlock({ py: "Python", html: "HTML", css: "CSS", php: "PHP", sql: "SQL" }[lang], p.answer, [], lang) : `<p>${esc(p.answerText)}</p>`}</details></section>`;
  const prev = list[i - 1], next = list[i + 1];
  s += `<nav class="next" aria-label="Previous and next">${prev ? `<a href="#${prev.id}"><span>Previous</span>${esc(prev.title)}</a>` : "<i></i>"}${next ? `<a href="#${next.id}"><span>Next</span>${esc(next.title)}</a>` : ""}</nav>`;
  const wide = matchMedia("(min-width:64rem)").matches;
  content.innerHTML = `<nav class="side" aria-label="${AREAS[p.area]} pages"><details${wide ? " open" : ""}><summary>All ${AREAS[p.area].toLowerCase()} pages</summary>${groupsOf(list).map(([g, l]) => `<h2>${g}</h2>${links(l, p.id)}`).join("")}</details></nav>
    <article class="body"><h1>${esc(p.title)}</h1><p class="intro">${rich(p.intro)}</p>${s}</article>`;
  content.querySelectorAll("table").forEach(t => { const d = document.createElement("div"); d.className = "scroll"; t.replaceWith(d); d.append(t); });
  const main = $("[data-main]", content); if (main) main.append(p.sql ? sqlRunner(p) : p.html ? webRunner(p) : pythonRunner(p.code, p));
  (p.more || []).forEach((m, n) => $(`[data-more="${n}"]`, content).append(pythonRunner(m.code, m.files || m.setup ? m : null)));
}
matchMedia("(min-width:64rem)").addEventListener("change", e => { const d = $(".side details"); if (d) d.open = e.matches; });

function route(first) {
  if (stopRunning) { stopRunning(); stopRunning = null; }
  const id = decodeURIComponent(location.hash.slice(1)), p = PAGES.find(x => x.id === id), only = AREAS[id] ? id : null;
  const area = p ? p.area : only;
  if (area) document.body.dataset.area = area; else delete document.body.dataset.area;
  document.querySelectorAll(".top nav a").forEach(a => a.dataset.area === area ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  p ? topic(p) : home(only);
  scrollTo(0, 0);
  if (first !== true) content.focus({ preventScroll: true });
}
$("#skip").addEventListener("click", e => { e.preventDefault(); content.focus(); });
addEventListener("hashchange", route);
route(true);
