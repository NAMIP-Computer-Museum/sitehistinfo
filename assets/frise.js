// Filtres de la frise : vue (tout, Bull, Belgique), thème et mot-clé, conservés dans l'adresse.
const f = document.getElementById("filtres");
if (f) {
  const plat = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const L = [...document.querySelectorAll(".ev,.mach")].map(e => ({ e, v: e.dataset.vue.split(" "), t: e.dataset.themes.split("|"), x: plat(e.textContent), m: e.classList.contains("mach") }));
  const go = maj => {
    const d = new FormData(f), v = d.get("vue") || "", t = d.get("theme"), m = plat(d.get("q")).split(/\s+/).filter(Boolean); let n = 0, k = 0;
    for (const l of L) { const ok = (!v || l.v.includes(v)) && (!t || l.t.includes(t)) && m.every(w => l.x.includes(w)); l.e.hidden = !ok; if (ok) l.m ? k++ : n++; }
    document.querySelectorAll(".annee,.previsions").forEach(a => a.hidden = !a.querySelector(".ev:not([hidden]),.mach:not([hidden])"));
    document.getElementById("compte").textContent = n + k ? `${n} événement${n > 1 ? "s" : ""}` + (k ? `, ${k} machine${k > 1 ? "s" : ""}` : "") : "Rien ne correspond. Essayez un autre thème ou un autre mot.";
    if (maj) { const p = new URLSearchParams([...d].filter(x => x[1])); history.replaceState(null, "", location.pathname + (p + "" ? "?" + p : "")); }
  };
  new URLSearchParams(location.search).forEach((v, k) => { if (f.elements[k]) f.elements[k].value = v; });
  f.addEventListener("input", () => go(true)); f.addEventListener("submit", e => e.preventDefault()); go(false);
}
// Page Machines : filtre par génération.
const g = document.getElementById("gen");
if (g) {
  const go = maj => {
    const v = g.elements.g.value; let n = 0;
    document.querySelectorAll(".cartes li").forEach(l => { l.hidden = v && l.dataset.g !== v; n += !l.hidden; });
    document.querySelectorAll(".groupe").forEach(s => s.hidden = !s.querySelector("li:not([hidden])"));
    document.getElementById("compte").textContent = n + " fiches";
    if (maj) history.replaceState(null, "", location.pathname + (v ? "?g=" + encodeURIComponent(v) : ""));
  };
  g.elements.g.value = new URLSearchParams(location.search).get("g") || ""; g.addEventListener("input", () => go(true)); g.addEventListener("submit", e => e.preventDefault()); go(false);
}
// Glossaire et inventaire : filtre par mot-clé.
document.querySelectorAll("form[data-filtre]").forEach(f => {
  const l = [...document.querySelectorAll(f.dataset.filtre)], net = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const textes = l.map(e => net(e.textContent)), termes = l.map(e => net((e.querySelector("dt") || e).textContent)), lettres = document.querySelector(".lettres");
  const go = () => {
    const q = net(f.elements.q.value.trim()); let n = 0;
    // Un terme qui contient le mot passe avant les définitions : si on en trouve, on ne montre que ceux-là.
    const parTerme = q && termes.some(t => t.includes(q));
    l.forEach((e, i) => { e.hidden = !!q && !(parTerme ? termes : textes)[i].includes(q); n += !e.hidden; });
    f.querySelector(".compte").textContent = n + " " + f.dataset.nom; if (lettres) lettres.hidden = !!q;
  };
  f.addEventListener("input", go); f.addEventListener("submit", e => e.preventDefault()); go();
});

// Recherche sur tout le site : l'index n'est chargé que sur cette page.
const rech = document.getElementById("cherche");
if (rech) {
  const net = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " ").toLowerCase();
  const bilan = document.getElementById("bilan"), res = document.getElementById("resultats"), types = document.getElementById("types"), ordre = ["Machines", "Dossiers", "Musée et pages", "Glossaire", "Chronologie"];
  // Un mot de la recherche doit commencer un mot du texte. Un nombre doit être entier (3 ne trouve pas 30) et « DPS7 » équivaut à « DPS 7 ».
  const motif = m => new RegExp((/^\d/.test(m) ? "(?<![0-9])" : "(?<![a-z0-9])") + m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/([a-z])(?=\d)/g, "$1[\\s.-]?") + (/\d$/.test(m) ? "(?![0-9])" : ""), "g");
  const el = (n, t, c) => { const e = document.createElement(n); if (t) e.textContent = t; if (c) e.className = c; return e; };
  // Texte NFC : la version nettoyée garde la même longueur, donc les positions correspondent.
  const extrait = (x, y, re) => {
    const p = el("p"), d = Math.min(...re.map(r => { r.lastIndex = 0; const m = r.exec(y); return m ? m.index : Infinity; }));
    let a = d === Infinity ? 0 : Math.max(0, d - 70); if (a) a = x.indexOf(" ", a) + 1;
    const b = Math.min(x.length, a + 230), z = [];
    re.forEach(r => { r.lastIndex = a; let m; while ((m = r.exec(y)) && m.index + m[0].length <= b) z.push([m.index, m.index + m[0].length]); });
    z.sort((i, j) => i[0] - j[0]); let c = a; if (a) p.append("… ");
    for (const [i, j] of z) { if (i < c) continue; p.append(x.slice(c, i), el("mark", x.slice(i, j))); c = j; }
    p.append(x.slice(c, b), b < x.length ? " …" : ""); return p;
  };
  let index;
  const go = async () => {
    const q = rech.elements.q.value.trim(), mots = net(q).split(/[\s,;:!?"«»()\/-]+/).filter(Boolean);
    history.replaceState(null, "", location.pathname + (q ? "?q=" + encodeURIComponent(q) : ""));
    if (!mots.length) { res.replaceChildren(); types.replaceChildren(); bilan.textContent = ""; return; }
    try {
      index ??= fetch(rech.dataset.index).then(r => { if (!r.ok) throw 0; return r.json(); }).then(l => l.map(d => { d.x = d.x.normalize("NFC").replace(/\s+/g, " "); d.nt = net(d.t); d.nx = net(d.x); return d; }));
      var l = await index;
    } catch { index = undefined; bilan.textContent = "La recherche n'a pas pu se charger. Vérifiez la connexion, puis réessayez."; return; }
    if (rech.elements.q.value.trim() !== q) return;
    const re = mots.map(motif), nb = (r, s) => (s.match(r) || []).length, suite = new RegExp(re.map(r => r.source).join("[^a-z0-9]*"));
    const T = l.map(d => { let s = 0; for (const r of re) { const a = nb(r, d.nt), b = nb(r, d.nx); if (!a && !b) return null; s += a * 20 + Math.min(b, 5); } if (suite.test(d.nt)) s += 40; else if (suite.test(d.nx)) s += 8; if (d.nt === mots.join(" ")) s += 50; return { d, s }; }).filter(Boolean);
    bilan.textContent = T.length ? T.length + (T.length > 1 ? " résultats" : " résultat") : "Aucun résultat. Essayez un seul mot, ou le début d'un mot.";
    types.replaceChildren(); res.replaceChildren();
    ordre.forEach((k, i) => {
      const g = T.filter(r => r.d.k === k); if (!g.length) return;
      if (k !== "Chronologie") g.sort((a, b) => b.s - a.s);
      const lien = el("a", k + " (" + g.length + ")"); lien.href = "#r" + i; types.append(lien);
      const s = el("section"), u = el("ul", "", "res"); s.id = "r" + i;
      const ajoute = (a, b) => g.slice(a, b).forEach(({ d }) => { const li = el("li"), a = el("a", d.t); a.href = d.u; li.append(a, extrait(d.x, d.nx, re)); u.append(li); });
      ajoute(0, 8); s.append(el("h2", k), u);
      if (g.length > 8) { const b = el("button", "Afficher les " + (g.length - 8) + " autres", "plus"); b.type = "button"; b.onclick = () => { ajoute(8); b.remove(); u.children[8].querySelector("a").focus(); }; s.append(b); }
      res.append(s);
    });
  };
  let attente; rech.addEventListener("input", () => { clearTimeout(attente); attente = setTimeout(go, 150); });
  rech.addEventListener("submit", e => { e.preventDefault(); go(); });
  rech.elements.q.value = new URLSearchParams(location.search).get("q") || ""; go();
}
