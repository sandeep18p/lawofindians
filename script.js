const $ = id => document.getElementById(id);
const reelUrl = id => "https://www.instagram.com/lawofindians/reel/" + id + "/";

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
