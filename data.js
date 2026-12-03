/* ===== DONNÉES DU PORTFOLIO BTS SIO SISR ===== */
const projets = [
  {
    id: "projet-glpi",
    domaine: "Systèmes et réseaux",
    titre: "GLPI : gestion de parc et support (ITSM)",
    periode: "1re année · BTS SIO SISR",
    techs: ["GLPI", "GLPI Agent", "Debian", "Apache", "MariaDB"],
    sections: [
      { titre: "Objectif et contexte", contenu: "Mise en place d’une solution centralisée de gestion des services informatiques (ITSM) et d’inventaire automatique du parc matériel et logiciel afin de tracer les incidents et demandes utilisateurs." },
      { titre: "Architecture et déploiement", contenu: "Installation d’un serveur Debian (stack LAMP : Apache, MariaDB, PHP), configuration de GLPI et déploiement de GLPI Agent sur les postes clients pour la remontée automatique des équipements." },
      { titre: "Fonctionnalités configurées", contenu: ["Gestion des tickets d’incidents et de demandes", "Création des profils, entités et habilitations", "Inventaire matériel et logiciel automatisé"] },
      { titre: "Compétences BTS SIO mobilisées", contenu: ["Gérer le patrimoine informatique", "Répondre aux incidents et aux demandes d’assistance et d’évolution"] },
      { titre: "Bilan technique", contenu: "Maîtrise de l’installation d’une application web métier sous Linux, gestion de base de données MariaDB et compréhension des processus de support ITIL." }
    ],
    images: [
      { src: "img/glpi-architecture.png", legende: "Schéma d’architecture GLPI" },
      { src: "img/glpi-admin.png", legende: "Interface d’administration" },
      { src: "img/glpi-tickets.png", legende: "Gestion des tickets d’incidents" }
    ],
    liens: [{ texte: "Documentation complète (PDF)", url: "docs/glpi.pdf" }]
  },
  {
    id: "projet-active-directory",
    domaine: "Systèmes et réseaux",
    titre: "Active Directory : annuaire et gestion centralisée",
    periode: "1re année · BTS SIO SISR",
    techs: ["Windows Server 2022", "Active Directory", "DNS", "DHCP", "GPO", "VirtualBox"],
    sections: [
      { titre: "Objectif et contexte", contenu: "Déploiement d’un annuaire Active Directory pour centraliser l’authentification, la gestion des utilisateurs et le partage sécurisé des ressources au sein d’un réseau d’entreprise virtualisé." },
      { titre: "Architecture et déploiement", contenu: "Installation de Windows Server 2022 en machine virtuelle, ajout des rôles AD DS, DNS et DHCP, promotion en contrôleur de domaine et jonction d’un poste client Windows." },
      { titre: "Fonctionnalités configurées", contenu: ["Structuration en unités d’organisation (OU), utilisateurs et groupes de sécurité", "Stratégies de groupe (GPO) : lecteurs réseau mappés, politique de mots de passe, restrictions", "Dossiers partagés avec gestion fine des droits NTFS et de partage", "Distribution dynamique des adresses IP via DHCP"] },
      { titre: "Compétences BTS SIO mobilisées", contenu: ["Gérer le patrimoine informatique", "Mettre à disposition des utilisateurs un service informatique"] },
      { titre: "Bilan technique", contenu: "Administration d’un domaine Windows Server, diagnostic réseau (résolution DNS / jonction au domaine) et rédaction de procédures techniques reproductibles." }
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
    id: "projet-worldtour",
    domaine: "Développement & Services Web",
    titre: "WorldTour : application web dynamique",
    periode: "2e année · BTS SIO SISR",
    techs: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    sections: [
      { titre: "Présentation du projet", contenu: "Conception et hébergement d’une application web interactive permettant de consulter et gérer des destinations et itinéraires." },
      { titre: "Architecture technique", contenu: "Interface front-end responsive, traitement serveur en PHP et stockage relationnel sous MySQL avec sécurisation des requêtes." },
      { titre: "Fonctionnalités clés", contenu: ["Navigation interactive", "Affichage et gestion dynamique du contenu depuis la base de données"] },
      { titre: "Démonstration et code source", contenu: "Application déployée et code source versionné sur GitHub." }
    ],
    images: [{ src: "img/worldtour.png", legende: "Capture de l’application WorldTour" }],
    liens: [
      { texte: "Voir la version hébergée", url: "https://exemple.fr/worldtour" },
      { texte: "Code source sur GitHub", url: "https://github.com/TON-PSEUDO/worldtour" }
    ]
  }
];

const stages = [
  {
    id: "stage-1",
    titre: "Stage de 1re année : Administration & Support",
    infos: "1re année · 5 semaines · Entreprise d'accueil",
    sections: [
      { titre: "Présentation de l’organisme d’accueil", contenu: "Présentation du secteur d’activité, de l’organisation du service informatique et de l’infrastructure existante (compléter avec le nom de l'entreprise et le lieu)." },
      { titre: "Missions et tâches réalisées", contenu: ["Support utilisateur de niveau 1 et 2, traitement des tickets", "Préparation, déploiement et masterisation de postes de travail", "Maintenance matérielle et logicielle du parc informatique"] },
      { titre: "Problématique rencontrée et solution", contenu: "Diagnostic d’un incident réseau/poste récurrent, analyse des journaux et mise en place d’une procédure de résolution documentée." },
      { titre: "Bilan professionnel", contenu: "Mise en pratique des fondamentaux SISR en environnement réel et amélioration de la communication avec les utilisateurs." }
    ],
    liens: [{ texte: "Rapport de stage 1re année (PDF)", url: "docs/rapport-stage1.pdf" }]
  },
  {
    id: "stage-2",
    titre: "Stage de 2e année : Infrastructure & Réseaux",
    infos: "2e année · 5 semaines · Entreprise d'accueil",
    sections: [
      { titre: "Présentation de l’organisme d’accueil", contenu: "Présentation du contexte technique, de l’architecture réseau et des enjeux de disponibilité et de sécurité (compléter avec le nom de l'entreprise et le lieu)." },
      { titre: "Missions et tâches réalisées", contenu: ["Administration des services systèmes et réseaux", "Supervision, sécurisation et documentation de l’infrastructure", "Participation à un projet d’évolution technique"] },
      { titre: "Problématique rencontrée et solution", contenu: "Analyse d’un besoin d’exploitation ou de sécurité, tests en environnement isolé et déploiement en production." },
      { titre: "Bilan professionnel", contenu: "Montée en autonomie sur l’administration d’infrastructure et préparation directe à l’épreuve E5 du BTS SIO SISR." }
    ],
    liens: [{ texte: "Rapport de stage 2e année (PDF)", url: "docs/rapport-stage2.pdf" }]
  }
];

const articlesVeille = [
  {
    titre: "Durcissement d’Active Directory et prévention des mouvements latéraux",
    date: "2026",
    theme: "Sécurité & Systèmes",
    source: "ANSSI / CERT-FR",
    resume: "Analyse des recommandations de l’ANSSI sur le modèle en tiers (Tiering), la gestion des comptes à privilèges et l’audit des stratégies GPO.",
    lien: "veille.pdf"
  },
  {
    titre: "Segmentation réseau par VLAN et filtrage inter-VLAN avec pfSense",
    date: "2026",
    theme: "Réseaux",
    source: "Documentation Netgate / RFC",
    resume: "Séparation logique des flux (administration, serveurs, postes utilisateurs, invités) pour limiter la surface d’attaque au sein d’un réseau local.",
    lien: "veille.pdf"
  },
  {
    titre: "Automatisation de l’inventaire et supervision proactive d’un parc IT",
    date: "2026",
    theme: "Administration & ITSM",
    source: "Documentation GLPI / ITIL",
    resume: "Couplage entre remontée d’inventaire par agents et gestion centralisée des incidents pour réduire le temps de résolution.",
    lien: "veille.pdf"
  }
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const bloc = c => Array.isArray(c) ? `<ul>${c.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(c)}</p>`;
const liens = l => !(l||[]).length ? "" : `<h5>Documents et preuves</h5><ul>${l.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.texte)}</a></li>`).join("")}</ul>`;
const images = im => (im||[]).map(i => `<figure><img src="${esc(i.src)}" alt="${esc(i.legende)}" loading="lazy" onerror="this.closest('figure').style.display='none'"><figcaption>${esc(i.legende)}</figcaption></figure>`).join("");
const fiche = (x, meta, tags) => `
  <details class="fiche" id="${esc(x.id)}">
    <summary><div class="meta">${esc(meta)}</div><h4>${esc(x.titre)}</h4>${tags ? `<ul class="tags">${tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}</summary>
    <div class="fiche-body">
      ${x.sections.map(sec => `<h5>${esc(sec.titre)}</h5>${bloc(sec.contenu)}`).join("")}
      ${images(x.images)}${liens(x.liens)}
    </div>
  </details>`;

const sl = document.getElementById("stages-liste");
if (sl) sl.innerHTML = stages.map(st => fiche(st, st.infos)).join("");

function ouvrir(){
  const e = document.getElementById(location.hash.slice(1));
  if (e && e.tagName === "DETAILS") { e.open = true; e.scrollIntoView(); }
}
addEventListener("hashchange", ouvrir);
ouvrir();
