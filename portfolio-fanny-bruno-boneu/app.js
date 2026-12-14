/* ===== INTERACTIVITÉ PORTFOLIO BTS SIO SISR ===== */

// 1. Année automatique dans le footer
document.querySelectorAll("footer").forEach((footer) => {
  footer.innerHTML = footer.innerHTML.replace(/\b20\d{2}\b/, new Date().getFullYear());
});

// 2. Filtres, recherche et dépliage sur projets.html
const projetsListe = document.getElementById("projets-liste");
if (projetsListe && typeof projets !== "undefined") {
  const domainesDisponibles = ["ALL", ...new Set(projets.map((p) => p.domaine))];
  const toolbar = document.createElement("div");
  toolbar.className = "toolbar";
  toolbar.innerHTML = `
    <div class="filtres" role="group" aria-label="Filtrer les projets">
      ${domainesDisponibles
        .map(
          (d, i) =>
            `<button type="button" class="chip ${i === 0 ? "active" : ""}" data-filtre="${esc(d)}">${d === "ALL" ? "Tous" : esc(d)}</button>`
        )
        .join("")}
    </div>
    <div class="actions-fiches">
      <input type="search" id="recherche-projets" placeholder="Rechercher (ex. GPO, GLPI, Debian)..." aria-label="Rechercher un projet">
      <button type="button" class="btn alt sm" id="toggle-fiches">Tout ouvrir</button>
    </div>
  `;
  projetsListe.before(toolbar);

  let filtreActif = "ALL";
  let termeRecherche = "";

  function afficherProjets() {
    const query = termeRecherche.trim().toLowerCase();
    const filtres = projets.filter((p) => {
      const matchDomaine = filtreActif === "ALL" || p.domaine === filtreActif;
      const texte = [
        p.titre,
        p.domaine,
        p.periode,
        ...(p.techs || []),
        ...(p.sections || []).map((s) => (Array.isArray(s.contenu) ? s.contenu.join(" ") : s.contenu))
      ]
        .join(" ")
        .toLowerCase();
      const matchRecherche = !query || texte.includes(query);
      return matchDomaine && matchRecherche;
    });

    if (!filtres.length) {
      projetsListe.innerHTML = `<p class="empty-state">Aucun projet ne correspond à votre recherche.</p>`;
      return;
    }

    const domaines = [...new Set(filtres.map((p) => p.domaine))];
    projetsListe.innerHTML = domaines
      .map(
        (d) =>
          `<h3 class="domaine">${esc(d)}</h3>` +
          filtres
            .filter((p) => p.domaine === d)
            .map((p) => fiche(p, p.periode, p.techs))
            .join("")
      )
      .join("");

    if (typeof ouvrir === "function") ouvrir();
  }

  afficherProjets();

  toolbar.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      toolbar.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filtreActif = btn.dataset.filtre;
      afficherProjets();
    });
  });

  document.getElementById("recherche-projets").addEventListener("input", (e) => {
    termeRecherche = e.target.value;
    afficherProjets();
  });

  const toggleBtn = document.getElementById("toggle-fiches");
  let toutOuvert = false;
  toggleBtn.addEventListener("click", () => {
    toutOuvert = !toutOuvert;
    document.querySelectorAll("#projets-liste details.fiche").forEach((d) => {
      d.open = toutOuvert;
    });
    toggleBtn.textContent = toutOuvert ? "Tout fermer" : "Tout ouvrir";
  });
}

// 3. Veille technologique dynamique sur veille.html
const veilleContainer = document.getElementById("veille-dynamique");
if (veilleContainer && typeof articlesVeille !== "undefined") {
  const themes = ["Tous", ...new Set(articlesVeille.map((a) => a.theme))];
  veilleContainer.innerHTML = `
    <div class="filtres" role="group" aria-label="Filtrer la veille">
      ${themes
        .map(
          (t, i) =>
            `<button type="button" class="chip ${i === 0 ? "active" : ""}" data-theme="${esc(t)}">${esc(t)}</button>`
        )
        .join("")}
    </div>
    <div id="veille-liste" class="veille-grid"></div>
  `;

  const liste = document.getElementById("veille-liste");
  function renderVeille(theme) {
    const items = theme === "Tous" ? articlesVeille : articlesVeille.filter((a) => a.theme === theme);
    liste.innerHTML = items
      .map(
        (item) => `
      <article class="stage">
        <div class="meta">${esc(item.date)} · ${esc(item.theme)} · ${esc(item.source)}</div>
        <h3>${esc(item.titre)}</h3>
        <p>${esc(item.resume)}</p>
        <p><a href="${esc(item.lien)}" target="_blank" rel="noopener">Consulter la synthèse (PDF) →</a></p>
      </article>
    `
      )
      .join("");
  }

  renderVeille("Tous");
  veilleContainer.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      veilleContainer.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderVeille(btn.dataset.theme);
    });
  });
}

// 4. Copie rapide de l'email sur contact.html
const contactSection = document.getElementById("contact");
if (contactSection) {
  const mailLink = document.querySelector('.side-links a[href^="mailto:"]');
  if (mailLink) {
    const email = mailLink.href.replace(/^mailto:/, "");
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn alt";
    copyBtn.textContent = "Copier l’adresse email";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Email copié ✓";
        setTimeout(() => {
          copyBtn.textContent = "Copier l’adresse email";
        }, 2200);
      } catch {
        copyBtn.textContent = email;
      }
    });
    const liensDiv = contactSection.querySelector(".contact-liens");
    if (liensDiv) liensDiv.prepend(copyBtn);
  }
}
