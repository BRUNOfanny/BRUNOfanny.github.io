/* ===== MODIFIE UNIQUEMENT CES DEUX LISTES ===== */
/* Chaque projet est classé automatiquement selon son "domaine". Une image absente est masquée. */
const projets = [
  {
    id: "projet-glpi", domaine: "Systèmes et réseaux", titre: "GLPI : gestion de parc et support (ITSM)",
    periode: "1re année · 2023-2024", techs: ["GLPI", "GLPI Agent", "Debian", "Apache", "MariaDB"],
    sections: [
      { titre: "Objectif et contexte", contenu: "Mise en place d’une solution de gestion des services informatiques et d’inventaire du parc matériel et logiciel. Explique ici pourquoi (contexte, besoin)." },
      { titre: "Architecture et déploiement", contenu: "Installation du serveur, configuration de GLPI et déploiement du GLPI Agent pour la remontée d’inventaire. Décris les étapes principales." },
      { titre: "Fonctionnalités configurées", contenu: ["Gestion des tickets d’incidents et de demandes", "Profils utilisateurs", "Inventaire du parc"] },
      { titre: "Bilan des compétences acquises", contenu: "Ce que tu as appris techniquement et ce que tu referais autrement." }
    ],
    images: [
      { src: "img/glpi-architecture.png", legende: "Schéma d’architecture" },
      { src: "img/glpi-admin.png", legende: "Interface d’administration" },
      { src: "img/glpi-tickets.png", legende: "Gestion des tickets d’incidents" }
    ],
    liens: [{ texte: "Documentation complète (PDF)", url: "docs/glpi.pdf" }]
  },
  {
    id: "projet-active-directory", domaine: "Systèmes et réseaux", titre: "Active Directory : annuaire et gestion centralisée",
    periode: "1re année · 2023-2024", techs: ["Windows Server 2022", "Active Directory", "DNS", "DHCP", "GPO", "VirtualBox"],
    sections: [
      { titre: "Objectif et contexte", contenu: "Mise en place d’un annuaire Active Directory pour centraliser la gestion des utilisateurs, des ordinateurs et des ressources d’une entreprise fictive (domaine entreprise.local), dans un environnement virtualisé." },
      { titre: "Architecture et déploiement", contenu: "Installation de Windows Server 2022 en machine virtuelle, ajout des rôles AD DS, DNS et DHCP, promotion en contrôleur de domaine, puis intégration d’un poste client Windows au domaine." },
      { titre: "Fonctionnalités configurées", contenu: ["Structure en unités d’organisation (OU), utilisateurs et groupes", "Stratégies de groupe (GPO) : lecteurs réseau, restrictions, politique de mots de passe", "Dossiers partagés avec droits NTFS selon les groupes", "Attribution automatique des adresses IP (DHCP)"] },
      { titre: "Problématique rencontrée et solution", contenu: "Décris un problème réel (ex. un poste qui ne rejoint pas le domaine à cause du DNS) et comment tu l’as résolu." },
      { titre: "Bilan des compétences acquises", contenu: "Administration d’un domaine Windows, gestion des droits, rédaction d’une documentation technique." }
    ],
    images: [
      { src: "img/ad-architecture.png", legende: "Schéma d’architecture du domaine" },
      { src: "img/ad-utilisateurs.png", legende: "Utilisateurs et ordinateurs Active Directory" },
      { src: "img/ad-gpo.png", legende: "Console de gestion des stratégies de groupe" }
    ],
    liens: [
      { texte: "1. Installation et promotion du contrôleur de domaine (PDF)", url: "docs/active-directory/01-installation.pdf" },
      { texte: "2. Création des OU, utilisateurs et groupes (PDF)", url: "docs/active-directory/02-utilisateurs-groupes.pdf" },
      { texte: "3. Stratégies de groupe GPO (PDF)", url: "docs/active-directory/03-gpo.pdf" },
      { texte: "4. Partages et droits NTFS (PDF)", url: "docs/active-directory/04-partages.pdf" },
      { texte: "5. Jonction d’un poste client au domaine (PDF)", url: "docs/active-directory/05-poste-client.pdf" }
    ]
  },
  {
    id: "projet-worldtour", domaine: "Développement", titre: "WorldTour : application web",
    periode: "2e année · 2024-2025", techs: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    sections: [
      { titre: "Présentation du concept", contenu: "Objectif de l’application (ex. découverte touristique, planification d’itinéraires) et public visé." },
      { titre: "Choix techniques et conception", contenu: "Technologies utilisées et pourquoi, structure de la base de données, maquettes." },
      { titre: "Fonctionnalités clés", contenu: ["Navigation interactive", "Gestion dynamique du contenu"] },
      { titre: "Démonstration et code source", contenu: "La version hébergée est fonctionnelle, le code est disponible sur GitHub." }
    ],
    images: [{ src: "img/worldtour.png", legende: "Capture de l’application" }],
    liens: [
      { texte: "Voir la version hébergée", url: "https://exemple.fr/worldtour" },
      { texte: "Code source sur GitHub", url: "https://github.com/TON-PSEUDO/worldtour" }
    ]
  }
];

const stages = [
  {
    id: "stage-1", titre: "Stage de 1re année : Entreprise A",
    infos: "Du 00/00/2024 au 00/00/2024 · Ville · 5 semaines",
    sections: [
      { titre: "Présentation de l’organisme d’accueil", contenu: "Secteur d’activité, taille de la structure, organisation du service informatique, environnement technique existant." },
      { titre: "Missions et tâches réalisées", contenu: ["Mission 1 (maintenance, support utilisateur…)", "Mission 2", "Mission 3"] },
      { titre: "Problématique rencontrée et solution", contenu: "Une situation concrète, la démarche de résolution et les outils utilisés." },
      { titre: "Bilan professionnel", contenu: "Apports techniques et humains (sans données confidentielles)." }
    ],
    liens: [{ texte: "Rapport de stage (PDF)", url: "docs/rapport-stage1.pdf" }]
  },
  {
    id: "stage-2", titre: "Stage de 2e année : Entreprise B",
    infos: "Du 00/00/2025 au 00/00/2025 · Ville · 5 semaines",
    sections: [
      { titre: "Présentation de l’organisme d’accueil", contenu: "Secteur d’activité, taille de la structure, service informatique, environnement technique." },
      { titre: "Missions et tâches réalisées", contenu: ["Mission 1", "Mission 2", "Mission 3"] },
      { titre: "Problématique rencontrée et solution", contenu: "Une situation concrète, la démarche et les outils." },
      { titre: "Bilan professionnel", contenu: "Apports techniques et humains." }
    ],
    liens: [{ texte: "Rapport de stage (PDF)", url: "docs/rapport-stage2.pdf" }]
  }
];
/* ============================================== */

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const bloc = c => Array.isArray(c) ? `<ul>${c.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(c)}</p>`;
const liens = l => !(l||[]).length ? "" : `<h5>Documents et liens</h5><ul>${l.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.texte)}</a></li>`).join("")}</ul>`;
const images = im => (im||[]).map(i => `<figure><img src="${esc(i.src)}" alt="${esc(i.legende)}" loading="lazy" onerror="this.closest('figure').style.display='none'"><figcaption>${esc(i.legende)}</figcaption></figure>`).join("");
const fiche = (x, meta, tags) => `
  <details class="fiche" id="${esc(x.id)}">
    <summary><div class="meta">${esc(meta)}</div><h4>${esc(x.titre)}</h4>${tags ? `<ul class="tags">${tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}</summary>
    <div class="fiche-body">
      ${x.sections.map(sec => `<h5>${esc(sec.titre)}</h5>${bloc(sec.contenu)}`).join("")}
      ${images(x.images)}${liens(x.liens)}
    </div>
  </details>`;


const pl = document.getElementById("projets-liste");
if (pl) {
  const domaines = [...new Set(projets.map(p => p.domaine))];
  pl.innerHTML = domaines.map(d =>
    `<h3 class="domaine">${esc(d)}</h3>` + projets.filter(p => p.domaine === d).map(p => fiche(p, p.periode, p.techs)).join("")).join("");
}
const sl = document.getElementById("stages-liste");
if (sl) sl.innerHTML = stages.map(st => fiche(st, st.infos)).join("");

/* Ouvre la fiche visée par le lien (ex. projets.html#projet-glpi) */
function ouvrir(){ const e = document.getElementById(location.hash.slice(1)); if (e && e.tagName === "DETAILS") { e.open = true; e.scrollIntoView(); } }
addEventListener("hashchange", ouvrir); ouvrir();
