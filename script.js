const $ = id => document.getElementById(id);
const reelUrl = id => "https://www.instagram.com/lawofindians/reel/" + id + "/";

// Vacancies
const MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const day = d => { const [y, m, n] = d.split("-"); return +n + " " + MON[m - 1]; };
const ist = (d, t) => new Date(d + "T" + t + ":00+05:30");
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const daysTo = d => Math.round((Date.parse(d) - Date.parse(today)) / 864e5);
const link = (u, t, c) => `<a class="btn small ${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`;

const row = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : "";
const lastBox = (j, left) => `<p class="when${left <= 3 ? " hot" : ""}"><span>Last date</span><b>${j.approx ? "Lagbhag " : ""}${day(j.last)}</b><span>${left === 0 ? "Aaj aakhri din" : left === 1 ? "Kal aakhri din" : left + " din baaki"}</span></p>`;
function links(j, applyText) {
  const site = j.site || j.notice;
  return `<div class="go">${link(site, "Official website", "light")}${j.pdf ? link(j.pdf, j.pdfText || "Official PDF", "light") : `<p class="nopdf">Direct PDF nahi hai, notice website par hai</p>`}${j.apply && j.apply !== site ? link(j.apply, j.applyText || applyText, "") : ""}</div>`;
}
function jobCard(j, open) {
  const when = open ? lastBox(j, daysTo(j.last))
    : `<p class="when"><span>Form kab</span><b>${j.start ? day(j.start) + " se" : j.month}</b>${j.last ? `<span>${day(j.last)} tak</span>` : ""}</p>`;
  return `<article class="job">${when}
    <div class="info"><h3>${j.title}</h3>
      <p class="org">${j.org}, ${j.place}${j.posts ? ` · <b>${j.posts} post</b>` : ""} ${j.level ? `<mark class="${j.level}">${j.level === "fresher" ? "Fresher" : "Experience"}</mark>` : ""}</p>
      <dl>${row("Salary", j.salary || "Notice me nahi likhi")}${row("In-hand", j.inhand && `Lagbhag ${j.inhand} <small>(andaaza)</small>`)}${row("Eligibility", j.who)}${row("Form fees", j.fee || "Notice me fees nahi likhi")}${row("Dhyan do", j.how)}</dl>
      ${j.approx ? `<p class="note">Notice me "publish hone se 30 din" likha hai, isliye date lagbhag hai. Jaldi bhejo.</p>` : ""}
    </div>${links(j, open ? "Apply karo" : "Yahan aayega")}
  </article>`;
}
// Har mahine khulne wali internship: aaj khuli hai ya agli baar kab
function monthly([from, to]) {
  const [y, m, n] = today.split("-").map(Number), pad = x => String(x).padStart(2, "0");
  const ahead = n > to, mm = ahead ? m % 12 + 1 : m, yy = ahead && m === 12 ? y + 1 : y;
  return { open: n >= from && n <= to, start: `${yy}-${pad(mm)}-${pad(from)}`, last: `${yy}-${pad(mm)}-${pad(to)}` };
}
function internCard(j) {
  const w = j.monthly && monthly(j.monthly);
  const when = j.last ? lastBox(j, daysTo(j.last)) : w && w.open ? lastBox(w, daysTo(w.last))
    : w ? `<p class="when"><span>Agla form</span><b>${day(w.start)}</b>${w.start !== w.last ? `<span>${day(w.last)} tak</span>` : ""}</p>`
    : `<p class="when"><span>Form kab</span><b>${j.when}</b></p>`;
  return `<article class="job">${when}
    <div class="info"><h3>${j.title}</h3>
      <p class="org">${j.org}, ${j.place} <mark class="${j.paid ? "fresher" : "experience"}">${j.paid ? "Paid" : j.paid === false ? "Unpaid" : "Stipend pata nahi"}</mark></p>
      <dl>${row("Stipend", j.stipend)}${row("Kitne din", j.time)}${row("Eligibility", j.who)}${row("Dhyan do", j.how)}</dl>
    </div>${links(j, "Apply karo")}
  </article>`;
}
const TABS = ["open", "soon", "intern"], LEVELS = [["", "Sab"], ["fresher", "Fresher"], ["experience", "Experience"]];
let level = "";
function showJobs() {
  const now = new Date(), alive = j => !j.last || ist(j.last, "23:59") > now;
  const live = JOBS.filter(j => !j.last || ist(j.last, j.time || "23:59") > now);
  const isOpen = j => j.last && (!j.start || j.start <= today);
  const allOpen = live.filter(isOpen).sort((a, b) => a.last.localeCompare(b.last));
  const allSoon = live.filter(j => !isOpen(j)).sort((a, b) => (a.start || a.sort).localeCompare(b.start || b.sort));
  const pick = list => list.filter(j => !level || j.level === level);
  const open = pick(allOpen), soon = pick(allSoon);
  const key = j => j.last || (j.monthly ? monthly(j.monthly).last : "9999");
  const intern = INTERNSHIPS.filter(alive).sort((a, b) => key(a).localeCompare(key(b)));
  $("n-open").textContent = allOpen.length; $("n-soon").textContent = allSoon.length; $("n-intern").textContent = intern.length;
  const none = `<p class="note">Is category me abhi kuch nahi hai. "Sab" dabao.</p>`;
  $("list-open").innerHTML = open.map(j => jobCard(j, true)).join("") || none;
  $("soon").innerHTML = soon.map(j => jobCard(j, false)).join("") || none;
  $("list-intern").innerHTML = intern.map(internCard).join("");
  $("watch").innerHTML = WATCH.map(w => `<li><a href="${w.url}" target="_blank" rel="noopener">${w.title}</a><span>${w.why}</span></li>`).join("");
  $("checked").textContent = `List ${CHECKED} ko check ki gayi. In-hand hamara andaaza hai, tax aur bhatte se badal sakta hai. Form bharne se pehle official notice zaroor padho.`;
  [...$("levels").children].forEach((b, i) => b.setAttribute("aria-pressed", LEVELS[i][0] === level));
}
LEVELS.forEach(([v, t]) => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = t; b.onclick = () => { level = v; showJobs(); };
  $("levels").append(b);
});
function showTab(name) {
  TABS.forEach(t => {
    const on = t === name;
    $("tab-" + t).setAttribute("aria-selected", on); $("tab-" + t).tabIndex = on ? 0 : -1; $("list-" + t).hidden = !on;
  });
  $("levels").hidden = name === "intern";
}
TABS.forEach((t, i) => {
  $("tab-" + t).onclick = () => { showTab(t); if (scrollY > 400) $("vacancies").scrollIntoView(); };
  $("tab-" + t).onkeydown = e => {
    const step = { ArrowRight: 1, ArrowLeft: 2 }[e.key];
    if (step) { const o = TABS[(i + step) % 3]; showTab(o); $("tab-" + o).focus(); }
  };
});
function fromHash() {
  const t = { "#coming-soon": "soon", "#internship": "intern", "#vacancies": "open" }[location.hash];
  if (t) { showTab(t); $("vacancies").scrollIntoView(); }
}
showTab("open"); showJobs(); fromHash(); addEventListener("hashchange", fromHash);

// Farak samjho
function showLaw(i) {
  const l = LAWS[i];
  [...$("picker").children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  $("law").style.setProperty("--c", l.color);
  $("law").innerHTML = `
    <div class="law-head"><h3>${l.name}</h3><span class="tag">BNS Section ${l.sec}</span></div>
    <p class="what">${l.what}</p>
    <dl><div><dt>Pehchaan</dt><dd>${l.key}</dd></div><div><dt>Saza</dt><dd>${l.saza}</dd></div></dl>
    <a href="${reelUrl(l.reel)}" target="_blank" rel="noopener">Iski reel dekho</a>`;
}
LAWS.forEach((l, i) => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = l.name; b.onclick = () => showLaw(i);
  $("picker").append(b);
});
showLaw(0);

// Reels
function showReels(type) {
  [...$("filters").children].forEach(b => b.setAttribute("aria-pressed", b.textContent === type));
  $("grid").innerHTML = REELS.filter(r => type === "Sab" || r.type === type).map(r => `
    <a class="reel" href="${reelUrl(r.id)}" target="_blank" rel="noopener">
      <img src="img/${r.img}" alt="" width="387" height="514" loading="lazy"><span>${r.title}</span>
    </a>`).join("");
}
["Sab", ...new Set(REELS.map(r => r.type))].forEach(t => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = t; b.onclick = () => showReels(t);
  $("filters").append(b);
});
showReels("Sab");

// Quiz
let qi = 0, score = 0;
function ask() {
  const q = QUIZ[qi];
  $("qcard").innerHTML = `<p class="count">Sawaal ${qi + 1} / ${QUIZ.length}</p><h3 tabindex="-1">${q.q}</h3>
    <div class="opts">${q.o.map(o => `<button type="button">${o}</button>`).join("")}</div><div class="ans" aria-live="polite"></div>`;
  const btns = [...$("qcard").querySelectorAll("button")];
  btns.forEach((b, i) => b.onclick = () => {
    btns.forEach(x => x.disabled = true);
    btns[q.a].classList.add("right");
    if (i === q.a) score++; else b.classList.add("wrong");
    const last = qi === QUIZ.length - 1;
    $("qcard").querySelector(".ans").innerHTML =
      `<p><b>${i === q.a ? "Sahi!" : "Galat."}</b> ${q.why}</p><button type="button" class="btn">${last ? "Score dekho" : "Agla sawaal"}</button>`;
    const next = $("qcard").querySelector(".ans button");
    next.onclick = () => { qi++; last ? finish() : ask(); $("qcard").querySelector("h3").focus({ preventScroll: true }); };
    next.focus({ preventScroll: true });
  });
}
function finish() {
  const msg = score === QUIZ.length ? "Vakeel sahab, kamaal!" : score >= 3 ? "Achha hai. Thodi reels aur." : "Reels dekho, phir wapas aao.";
  $("qcard").innerHTML = `<p class="count">Aapka score</p><h3 tabindex="-1" class="score">${score} / ${QUIZ.length}</h3><p>${msg}</p><button type="button" class="btn">Phir se khelo</button>`;
  $("qcard").querySelector("button").onclick = () => { qi = score = 0; ask(); };
}
ask();
