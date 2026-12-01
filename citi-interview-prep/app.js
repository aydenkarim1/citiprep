(() => {
  "use strict";
  const D = window.PREP;
  const KEY = "citi-prep-v2";
  const OLD_KEY = "citi-interview-prep-v1";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape, then highlight [facts only you know].
  const fmt = s => esc(s).replace(/\[([^\]]+)\]/g, '<span class="blank">[$1]</span>');

  const RISK = { high: 0, check: 1, ok: 2 };
  const CV = D.cv.slice().sort((a, b) => RISK[a.r] - RISK[b.r]);
  const QS = D.qs, AS = D.asks;
  const TABS = ["cv", "qs", "ask"];

  const fresh = () => ({ v: 2, tab: "cv", cv: {}, fill: {}, draft: {}, final: {}, rate: {}, ask: {}, sel: QS[0].id });
  let S = fresh();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && saved.v === 2) S = Object.assign(fresh(), saved);
  } catch (e) { /* storage blocked: work in memory */ }
  if (location.hash && TABS.includes(location.hash.slice(1))) S.tab = location.hash.slice(1);

  let statusTimer;
  function status(t) {
    const el = $("#save");
    el.textContent = t;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { el.textContent = ""; }, 2500);
  }
  function save(quiet) {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
      if (!quiet) status("Saved in this browser");
    } catch (e) {
      status("Not saving: browser storage is off. Use Copy for Claude to keep your work.");
    }
    stats();
  }
  let saveTimer;
  const saveSoon = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => save(), 400); };

  const has = (obj, id) => String(obj[id] || "").trim().length > 0;
  const qState = id => has(S.final, id) ? ["fin", "Final"] : has(S.draft, id) ? ["dr", "Drafted"] : ["to", "To write"];

  function stats() {
    const solid = CV.filter(c => S.cv[c.id] === "solid").length;
    const fin = QS.filter(q => has(S.final, q.id)).length;
    const dr = QS.filter(q => has(S.draft, q.id)).length;
    const picked = AS.filter(a => S.ask[a.id] && S.ask[a.id].pick).length;
    $("#stats").innerHTML =
      `<div class="stat"><b>${solid} of ${CV.length}</b><span>CV lines solid</span></div>` +
      `<div class="stat"><b>${fin} of ${QS.length}</b><span>Answers final, ${dr} drafted</span></div>` +
      `<div class="stat"><b>${picked} of 3</b><span>Questions for Karim picked</span></div>`;
  }

  /* ---------- CV pass ---------- */
  let cur = 0;
  function renderCV() {
    let h = `<div class="wrap"><p class="hint">${esc(D.cvSource)} Riskiest first. Say the true version out loud, check the follow ups, then mark it. Keys: <kbd>J</kbd> and <kbd>K</kbd> to move, <kbd>1</kbd> solid, <kbd>2</kbd> fix.</p><p class="prog" id="prog"></p>`;
    for (const c of CV) h += cvCard(c);
    h += oldNotes() + `</div>`;
    $("#main").innerHTML = h;
    prog();
    focusCard(Math.min(cur, CV.length - 1), false);
  }
  function cvCard(c) {
    const st = S.cv[c.id] || "";
    const lab = { high: "Risky", check: "Check", ok: "Fine" }[c.r];
    const probes = (c.probes || []).map(p => `<div class="pq"><p class="pqq">${esc(p.q)}</p><p class="pqa">${fmt(p.a)}</p></div>`).join("");
    const fills = (c.fill || []).map((f, i) => {
      const k = c.id + ":" + i;
      return `<label class="fl"><span>${esc(f)}</span><input type="text" data-fill="${k}" value="${esc(S.fill[k] || "")}" placeholder="Only you know this" autocomplete="off"></label>`;
    }).join("");
    return `<article class="cvc r-${c.r}${st ? " is-" + st : ""}" id="cv-${c.id}" data-card="${c.id}" tabindex="-1" aria-label="${esc(c.sec)}">
<div class="cvh"><span class="sec">${esc(c.sec)}</span><span class="flag ${c.r}">${lab}</span></div>
<blockquote class="cvt">${esc(c.t)}</blockquote>
${c.why ? `<p class="why ${c.r}">${esc(c.why)}</p>` : ""}
<p class="say"><b>Say:</b> ${esc(c.say)}</p>
${probes ? `<details class="probes"${c.r === "high" ? " open" : ""}><summary>If he pushes (${c.probes.length})</summary>${probes}</details>` : ""}
${fills ? `<div class="fills">${fills}</div>` : ""}
<div class="mk"><button type="button" class="mb solid" data-cv="${c.id}" data-v="solid" aria-pressed="${st === "solid"}">Solid <kbd>1</kbd></button><button type="button" class="mb fix" data-cv="${c.id}" data-v="fix" aria-pressed="${st === "fix"}">Fix <kbd>2</kbd></button></div>
</article>`;
  }
  function prog() {
    const el = $("#prog");
    if (!el) return;
    const solid = CV.filter(c => S.cv[c.id] === "solid").length;
    const fix = CV.filter(c => S.cv[c.id] === "fix").length;
    el.textContent = `${solid} solid, ${fix} to fix, ${CV.length - solid - fix} not marked`;
  }
  function focusCard(i, scroll = true) {
    cur = Math.max(0, Math.min(CV.length - 1, i));
    $$(".cvc").forEach((el, j) => el.classList.toggle("cur", j === cur));
    const el = $$(".cvc")[cur];
    if (el && scroll) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: "start", behavior: "smooth" }); }
  }
  function markCV(id, v) {
    S.cv[id] = S.cv[id] === v ? "" : v;
    const el = $("#cv-" + id);
    if (el) {
      el.classList.remove("is-solid", "is-fix");
      if (S.cv[id]) el.classList.add("is-" + S.cv[id]);
      $$("[data-cv]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === S.cv[id])));
    }
    prog();
    save();
    const i = CV.findIndex(c => c.id === id);
    if (S.cv[id] && i < CV.length - 1) focusCard(i + 1);
  }
  function oldNotes() {
    try {
      const old = JSON.parse(localStorage.getItem(OLD_KEY) || "null");
      const notes = old && old.notes ? Object.entries(old.notes).filter(([, t]) => String(t).trim()) : [];
      if (!notes.length) return "";
      return `<details class="old"><summary>Notes from the old version (${notes.length})</summary><ul>${notes.map(([k, t]) => `<li><b>${esc(k)}</b> ${esc(t)}</li>`).join("")}</ul></details>`;
    } catch (e) { return ""; }
  }

  /* ---------- Questions ---------- */
  let drill = null; // { queue: [...ids], shown: bool, start: ms, done: {got, again} }
  let tick;
  function renderQS() {
    if (drill) return renderDrill();
    const q = QS.find(x => x.id === S.sel) || QS[0];
    const g = D.groups.find(x => x.id === q.g);
    const finals = QS.filter(x => has(S.final, x.id)).length;
    let list = "";
    for (const gr of D.groups) {
      list += `<p class="gl">${esc(gr.name)}</p>`;
      for (const x of QS.filter(y => y.g === gr.id)) {
        const st = qState(x.id);
        const r = S.rate[x.id];
        list += `<button type="button" class="qrow${x.id === q.id ? " on" : ""}" data-sel="${x.id}" aria-current="${x.id === q.id}"><span>${esc(x.lab)}</span><span class="tags">${r ? `<span class="rt ${r}" title="Last practice">${{ got: "Got", shaky: "Shaky", miss: "Missed" }[r]}</span>` : ""}<span class="st ${st[0]}" data-st="${x.id}">${st[1]}</span></span></button>`;
      }
    }
    const i = QS.indexOf(q);
    const ul = a => `<ul>${(a || []).map(x => `<li>${fmt(x)}</li>`).join("")}</ul>`;
    $("#main").innerHTML = `<div class="qwrap">
<aside class="qlist" aria-label="Questions">
<button type="button" class="btn prac" id="practise"${finals ? "" : " disabled"}>Practise final answers (${finals})</button>
<p class="small">${finals ? "Out loud, timed, then rate yourself." : "Final answers appear here once we've tailored them."}</p>
${list}
</aside>
<article class="qd" aria-labelledby="qh">
<p class="meta">${esc(g ? g.name : "")} · aim for about ${q.t} seconds</p>
<h2 class="q" id="qh">${esc(q.q)}</h2>
<p class="tests"><b>What he's testing.</b> ${esc(q.tests)}</p>
<div class="cols">
<section><h3>Tailor it with</h3>${ul(q.tailor)}</section>
<section><h3>Your evidence</h3>${ul(q.ev)}<h3>Avoid</h3>${ul(q.avoid)}</section>
</div>
<div class="steps2">
<label class="lab" for="draft">1. What you want to get across</label>
<p class="small">Your own words, rough is fine. When a few are done, press Copy for Claude and paste it in the chat. We tailor them together.</p>
<textarea id="draft" data-draft="${q.id}" rows="6" placeholder="The points you want him to remember...">${esc(S.draft[q.id] || "")}</textarea>
<label class="lab" for="final">2. Final answer</label>
<p class="small">After we tailor it. Paste it here, or use Paste from Claude to fill several at once.</p>
<textarea id="final" data-final="${q.id}" rows="8" placeholder="Empty until we've tailored it.">${esc(S.final[q.id] || "")}</textarea>
</div>
<div class="nav"><button type="button" class="btn" data-go="${i - 1}"${i ? "" : " disabled"}>Previous</button><button type="button" class="btn" data-go="${i + 1}"${i < QS.length - 1 ? "" : " disabled"}>Next</button></div>
</article></div>`;
  }
  function refreshState(id) {
    const el = $(`[data-st="${id}"]`);
    if (!el) return;
    const st = qState(id);
    el.className = "st " + st[0];
    el.textContent = st[1];
    const p = $("#practise");
    if (p) {
      const n = QS.filter(x => has(S.final, x.id)).length;
      p.disabled = !n;
      p.textContent = `Practise final answers (${n})`;
    }
  }

  function startDrill() {
    const rank = id => ({ miss: 0, undefined: 1, shaky: 2, got: 3 })[S.rate[id]];
    const queue = QS.filter(x => has(S.final, x.id)).map(x => x.id).sort((a, b) => rank(a) - rank(b));
    if (!queue.length) return;
    drill = { queue, shown: false, start: Date.now(), got: 0, again: 0 };
    renderQS();
  }
  function renderDrill() {
    clearInterval(tick);
    if (!drill.queue.length) {
      $("#main").innerHTML = `<div class="wrap"><article class="card done"><h2>Round done</h2><p>${drill.got} got first time or after a repeat, ${drill.again} repeats along the way.</p><div class="nav"><button type="button" class="btn" id="again">Go again</button><button type="button" class="btn" id="stop">Back to questions</button></div></article></div>`;
      return;
    }
    const q = QS.find(x => x.id === drill.queue[0]);
    $("#main").innerHTML = `<div class="wrap"><article class="card">
<div class="dtop"><p class="meta">${drill.queue.length} left in this round · aim for about ${q.t} seconds</p><button type="button" class="btn sm" id="stop">Stop</button></div>
<h2 class="q">${esc(q.q)}</h2>
<div class="tline"><span class="timer" id="timer" aria-live="off">0:00</span><span class="small">Say it out loud first.</span></div>
${drill.shown
  ? `<div class="ans">${fmt(S.final[q.id])}</div>
<div class="rate" role="group" aria-label="How did that go"><button type="button" class="btn got" data-rate="got">Got it <kbd>1</kbd></button><button type="button" class="btn shaky" data-rate="shaky">Shaky <kbd>2</kbd></button><button type="button" class="btn miss" data-rate="miss">Missed <kbd>3</kbd></button></div>`
  : `<button type="button" class="btn big" id="reveal">Show my answer <kbd>Space</kbd></button>`}
</article></div>`;
    const t0 = drill.start;
    const draw = () => {
      const s = Math.floor((Date.now() - t0) / 1000);
      const el = $("#timer");
      if (!el) return;
      el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      el.classList.toggle("over", s > q.t);
    };
    draw();
    if (!drill.shown) tick = setInterval(draw, 500);
  }
  function rateDrill(r) {
    const id = drill.queue.shift();
    S.rate[id] = r;
    if (r === "got") drill.got++;
    else { drill.again++; drill.queue.splice(Math.min(r === "miss" ? 2 : 4, drill.queue.length), 0, id); }
    drill.shown = false;
    drill.start = Date.now();
    save(true);
    renderDrill();
  }

  /* ---------- Ask Karim ---------- */
  function renderAsk() {
    const picked = AS.filter(a => S.ask[a.id] && S.ask[a.id].pick).length;
    let h = `<div class="wrap"><p class="hint">Pick three: one on AI and data, one on trade, one spare. The best ones pass all three tests. Rewrite each in your own words; we tailor the wording after.</p><p class="prog">${picked} of 3 picked</p>`;
    for (const g of D.askGroups) {
      h += `<h2 class="ag">${esc(g.name)}</h2>`;
      for (const a of AS.filter(x => x.g === g.id)) {
        const s = S.ask[a.id] || {};
        const chip = (k, t) => `<button type="button" class="chip" data-ask="${a.id}" data-k="${k}" aria-pressed="${!!s[k]}">${t}</button>`;
        h += `<article class="ac${s.pick ? " picked" : ""}">
<p class="atopic">${esc(a.topic)}</p>
<label class="sr" for="w-${a.id}">Your wording</label>
<textarea id="w-${a.id}" data-askw="${a.id}" rows="3">${esc(s.w != null ? s.w : a.q)}</textarea>
<p class="small"><b>Why it works.</b> ${esc(a.why)}</p>
<p class="small"><b>Follow up.</b> ${esc(a.follow)}</p>
<div class="chips">${chip("r", "Shows research")}${chip("o", "Invites his view")}${chip("f", "I can follow up")}<button type="button" class="chip pick" data-ask="${a.id}" data-k="pick" aria-pressed="${!!s.pick}">${s.pick ? "Picked" : "Pick"}</button></div>
</article>`;
      }
    }
    $("#main").innerHTML = h + `</div>`;
  }

  /* ---------- Copy for Claude / Paste from Claude ---------- */
  function exportText() {
    const out = [`CITI PREP EXPORT, ${new Date().toLocaleString("en-GB")}`, ""];
    out.push("CV PASS");
    for (const c of CV) {
      const st = S.cv[c.id] || "not marked";
      const fills = (c.fill || []).map((f, i) => [f, S.fill[c.id + ":" + i]]).filter(([, v]) => String(v || "").trim());
      if (st === "not marked" && !fills.length) continue;
      out.push(`- ${c.sec}: ${st}`);
      fills.forEach(([f, v]) => out.push(`    ${f}: ${v}`));
    }
    out.push("", "QUESTIONS");
    for (const q of QS) {
      if (!has(S.draft, q.id) && !has(S.final, q.id)) continue;
      out.push(`@@${q.id} ${q.lab}`);
      if (has(S.draft, q.id)) out.push(`My points: ${S.draft[q.id].trim()}`);
      if (has(S.final, q.id)) out.push(`Current final: ${S.final[q.id].trim()}`);
      if (S.rate[q.id]) out.push(`Last practice: ${S.rate[q.id]}`);
      out.push("");
    }
    out.push("QUESTIONS FOR KARIM");
    for (const a of AS) {
      const s = S.ask[a.id];
      if (!s) continue;
      const tests = ["r", "o", "f"].filter(k => s[k]).map(k => ({ r: "research", o: "his view", f: "can follow up" })[k]).join(", ");
      if (!s.pick && !tests && s.w == null) continue;
      out.push(`@@${a.id} ${a.topic}${s.pick ? " (PICKED)" : ""}${tests ? " [" + tests + "]" : ""}`);
      if (s.w != null && s.w !== a.q) out.push(`My wording: ${s.w.trim()}`);
      out.push("");
    }
    return out.join("\n");
  }
  async function copyAll() {
    const text = exportText();
    try {
      await navigator.clipboard.writeText(text);
      status("Copied. Paste it into the chat.");
      $("#tray").innerHTML = "";
    } catch (e) {
      $("#tray").innerHTML = `<div class="trayin"><p class="small">Copying is blocked here. Select all of this and copy it.</p><textarea id="cpy" rows="10" readonly>${esc(text)}</textarea><button type="button" class="btn" data-close>Close</button></div>`;
      $("#cpy").select();
    }
  }
  function pasteBox() {
    $("#tray").innerHTML = `<div class="trayin"><label class="lab" for="pin">Paste from Claude</label><p class="small">Paste the block I send you. Lines starting with @@q fill final answers; @@a lines fill your questions for Karim.</p><textarea id="pin" rows="10"></textarea><div class="nav"><button type="button" class="btn" id="doimport">Import</button><button type="button" class="btn" data-close>Close</button></div></div>`;
    $("#pin").focus();
  }
  function importText(text) {
    let n = 0, id = null, buf = [];
    const flush = () => {
      if (!id) return;
      const body = buf.join("\n").trim();
      if (body) {
        if (QS.some(q => q.id === id)) { S.final[id] = body; n++; }
        else if (AS.some(a => a.id === id)) { S.ask[id] = Object.assign({}, S.ask[id], { w: body }); n++; }
      }
      buf = [];
    };
    for (const line of String(text).split(/\r?\n/)) {
      const m = line.match(/^@@(q\d+|a\d+)\b/);
      if (m) { flush(); id = m[1]; continue; }
      if (id) buf.push(line);
    }
    flush();
    save(true);
    status(n ? `Imported ${n}` : "Nothing found. Each block starts with a line like @@q1");
    if (n) { $("#tray").innerHTML = ""; render(); }
  }
  function backup() {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `citi-prep-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function restore(file) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const s = JSON.parse(r.result);
        if (!s || s.v !== 2) throw new Error("wrong file");
        S = Object.assign(fresh(), s);
        save(true);
        status("Restored");
        render();
      } catch (e) { status("That file isn't a backup from this page."); }
    };
    r.readAsText(file);
  }

  /* ---------- Shell ---------- */
  function render() {
    clearInterval(tick);
    $$("[data-tab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === S.tab)));
    if (S.tab === "cv") renderCV();
    else if (S.tab === "qs") renderQS();
    else renderAsk();
    stats();
  }
  function setTab(t) {
    if (!TABS.includes(t)) return;
    S.tab = t;
    drill = null;
    history.replaceState(null, "", "#" + t);
    save(true);
    render();
    window.scrollTo({ top: 0 });
  }

  document.addEventListener("click", e => {
    const t = e.target.closest("button, [data-close]");
    if (!t) return;
    if (t.dataset.tab) return setTab(t.dataset.tab);
    if (t.dataset.cv) return markCV(t.dataset.cv, t.dataset.v);
    if (t.dataset.sel) { S.sel = t.dataset.sel; save(true); renderQS(); const d = $(".qd"); if (d && window.innerWidth < 901) d.scrollIntoView({ block: "start" }); return; }
    if (t.dataset.go != null && t.dataset.go !== "") { const q = QS[+t.dataset.go]; if (q) { S.sel = q.id; save(true); renderQS(); window.scrollTo({ top: 0 }); } return; }
    if (t.id === "practise") return startDrill();
    if (t.id === "reveal") { drill.shown = true; return renderDrill(); }
    if (t.dataset.rate) return rateDrill(t.dataset.rate);
    if (t.id === "stop") { drill = null; return renderQS(); }
    if (t.id === "again") return startDrill();
    if (t.dataset.ask) {
      const s = S.ask[t.dataset.ask] = Object.assign({}, S.ask[t.dataset.ask]);
      const k = t.dataset.k;
      if (k === "pick" && !s.pick && AS.filter(a => S.ask[a.id] && S.ask[a.id].pick).length >= 3) { status("Three picked already. Unpick one first."); return; }
      s[k] = !s[k];
      save(true);
      return renderAsk();
    }
    if (t.id === "copy") return copyAll();
    if (t.id === "paste") return pasteBox();
    if (t.id === "doimport") return importText($("#pin").value);
    if (t.dataset.close != null) { $("#tray").innerHTML = ""; return; }
    if (t.id === "backup") return backup();
  });

  document.addEventListener("input", e => {
    const t = e.target;
    if (t.dataset.fill) { S.fill[t.dataset.fill] = t.value; return saveSoon(); }
    if (t.dataset.draft) { S.draft[t.dataset.draft] = t.value; refreshState(t.dataset.draft); return saveSoon(); }
    if (t.dataset.final) { S.final[t.dataset.final] = t.value; refreshState(t.dataset.final); return saveSoon(); }
    if (t.dataset.askw) { S.ask[t.dataset.askw] = Object.assign({}, S.ask[t.dataset.askw], { w: t.value }); return saveSoon(); }
  });
  $("#restore").addEventListener("change", e => { if (e.target.files[0]) restore(e.target.files[0]); e.target.value = ""; });

  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest("input, textarea, select, summary")) return;
    if (S.tab === "cv") {
      if (e.key === "j" || e.key === "J") { e.preventDefault(); focusCard(cur + 1); }
      else if (e.key === "k" || e.key === "K") { e.preventDefault(); focusCard(cur - 1); }
      else if (e.key === "1") { e.preventDefault(); markCV(CV[cur].id, "solid"); }
      else if (e.key === "2") { e.preventDefault(); markCV(CV[cur].id, "fix"); }
    } else if (S.tab === "qs" && drill && drill.queue.length) {
      if ((e.key === " " || e.key === "Enter") && !drill.shown) {
        if (e.target.closest("button")) return; // the focused button handles it
        e.preventDefault(); drill.shown = true; renderDrill();
      } else if (drill.shown && ["1", "2", "3"].includes(e.key)) { e.preventDefault(); rateDrill({ 1: "got", 2: "shaky", 3: "miss" }[e.key]); }
    }
  });
  document.addEventListener("focusin", e => {
    const card = e.target.closest && e.target.closest(".cvc");
    if (card) { const i = CV.findIndex(c => c.id === card.dataset.card); if (i >= 0 && i !== cur) { cur = i; $$(".cvc").forEach((el, j) => el.classList.toggle("cur", j === cur)); } }
  });

  $("#updated").textContent = D.updated;
  render();
})();
