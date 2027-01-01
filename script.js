const $ = id => document.getElementById(id);
const reelUrl = id => "https://www.instagram.com/lawofindians/reel/" + id + "/";

// Vacancies
const MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const day = d => { const [y, m, n] = d.split("-"); return +n + " " + MON[m - 1]; };
const ist = (d, t) => new Date(d + "T" + t + ":00+05:30");
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const daysTo = d => Math.round((Date.parse(d) - Date.parse(today)) / 864e5);
const link = (u, t, c) => `<a class="btn small ${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`;

function jobCard(j, open) {
  const left = j.last ? daysTo(j.last) : 0;
  const when = open
    ? `<p class="when${left <= 3 ? " hot" : ""}"><span>Last date</span><b>${j.approx ? "Lagbhag " : ""}${day(j.last)}</b><span>${left === 0 ? "Aaj aakhri din" : left === 1 ? "Kal aakhri din" : left + " din baaki"}</span></p>`
    : `<p class="when"><span>Form kab</span><b>${j.start ? day(j.start) + " se" : j.month}</b>${j.last ? `<span>${day(j.last)} tak</span>` : ""}</p>`;
  return `<article class="job">${when}
    <div class="info"><h3>${j.title}</h3>
      <p class="org">${j.org}, ${j.place}${j.posts ? ` · <b>${j.posts} post</b>` : ""}${j.fresher ? ` <mark>Fresher bhi</mark>` : ""}</p>
      <dl><dt>Eligibility</dt><dd>${j.who}</dd><dt>Form fees</dt><dd>${j.fee || "Notice me fees nahi likhi"}</dd>${j.how ? `<dt>Dhyan do</dt><dd>${j.how}</dd>` : ""}</dl>
      ${j.approx ? `<p class="note">Notice me "publish hone se 30 din" likha hai, isliye date lagbhag hai. Jaldi bhejo.</p>` : ""}
    </div>
    <div class="go">${link(j.notice, "Official notice", "light")}${j.apply ? link(j.apply, j.applyText || (open ? "Apply karo" : "Yahan aayega"), "") : ""}</div>
  </article>`;
}
function showJobs() {
  const now = new Date();
  const live = JOBS.filter(j => !j.last || ist(j.last, j.time || "23:59") > now);
  const isOpen = j => j.last && (!j.start || j.start <= today);
  const open = live.filter(isOpen).sort((a, b) => a.last.localeCompare(b.last));
  const soon = live.filter(j => !isOpen(j)).sort((a, b) => (a.start || a.sort).localeCompare(b.start || b.sort));
  $("n-open").textContent = open.length; $("n-soon").textContent = soon.length;
  $("list-open").innerHTML = open.map(j => jobCard(j, true)).join("") || `<p class="note">Abhi koi vacancy open nahi hai. Coming soon dekho.</p>`;
  $("soon").innerHTML = soon.map(j => jobCard(j, false)).join("");
  $("watch").innerHTML = WATCH.map(w => `<li><a href="${w.url}" target="_blank" rel="noopener">${w.title}</a><span>${w.why}</span></li>`).join("");
  $("checked").textContent = `List ${CHECKED} ko check ki gayi. Form bharne se pehle official notice zaroor padho.`;
}
function showTab(name) {
  ["open", "soon"].forEach(t => {
    const on = t === name;
    $("tab-" + t).setAttribute("aria-selected", on); $("tab-" + t).tabIndex = on ? 0 : -1; $("list-" + t).hidden = !on;
  });
}
["open", "soon"].forEach((t, i, all) => {
  $("tab-" + t).onclick = () => { showTab(t); if (scrollY > 400) $("vacancies").scrollIntoView(); };
  $("tab-" + t).onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) { const o = all[1 - i]; showTab(o); $("tab-" + o).focus(); } };
});
showJobs(); showTab(location.hash === "#coming-soon" ? "soon" : "open");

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
