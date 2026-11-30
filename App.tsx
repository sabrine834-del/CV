import { Fragment, useState } from "react";

type IconName = "arrow" | "check" | "chevron" | "download" | "linkedin" | "mail" | "map" | "phone";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    download: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 21h14" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
        <path d="M2 9h4v12H2z" />
        <path d="M4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    map: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

type Mission = {
  client: string;
  period: string;
  category: string;
  title: string;
  description?: string;
  role?: string;
  outsideExpleo?: boolean;
  details: string[];
};

const missions: Mission[] = [
  {
    client: "Alstom",
    period: "03/2026 — Présent",
    category: "Industrie",
    title: "Déploiement Solution IBM (EWS)",
    description:
      "Déploiement d'IBM Engineering Workflow Management (EWM), plateforme de gestion collaborative des projets d'ingénierie, afin de centraliser et structurer les activités des équipes Alstom.",
    details: [
      "Cadrage et analyse des besoins : Conduit des ateliers de recueil et d'analyse des besoins métiers auprès des key users, puis défini et fait valider la solution cible pour garantir son alignement avec les enjeux business.",
      "Design fonctionnel : Rédigé les spécifications fonctionnelles détaillées et assuré l'interface avec les équipes de développement tout au long de la phase de build, de l'instruction des anomalies jusqu'à la mise en production.",
      "Gouvernance du changement : Piloté le suivi et la priorisation des demandes d'évolution (change requests) via des points de synchronisation récurrents avec les key users, en arbitrant entre valeur métier et faisabilité.",
      "Stratégie de recette (UAT) : Défini les scénarios de test et construit les plans de recette, puis orchestré les campagnes de tests utilisateurs avec un suivi régulier de l'avancement et des anomalies.",
      "Conduite du changement et adoption : Déployé un dispositif d'accompagnement des collaborateurs sur la prise en main de la solution, afin d'harmoniser la compréhension des évolutions et des nouvelles fonctionnalités et de favoriser l'adoption.",
    ],
  },
  {
    client: "Sanofi",
    period: "07/2025 — 01/2026",
    category: "Life Science",
    title: "Plateforme IA « SimplY »",
    description:
      "Déploiement international de la plateforme Simply, une solution d'analyse des rendements de fabrication alimentée par l'intelligence artificielle de Sanofi.",
    role: "Business Analyst / Consultante en transformation digitale – Analyse des processus métiers et accompagnement au déploiement international.",
    details: [
      "Cartographie et analyse des processus opérationnels existants (AS-IS) sur les sites industriels aux États-Unis, en Espagne et en France, afin de comprendre les pratiques locales et les spécificités de chaque site.",
      "Définition des processus cibles (TO-BE), identification des écarts entre les processus existants et les fonctionnalités de la plateforme SimplY, et proposition d'adaptations fonctionnelles répondant aux besoins spécifiques de chaque site.",
      "Harmonisation des processus opérationnels et alignement des pratiques locales avec les fonctionnalités de la plateforme d'analyse des rendements de fabrication basée sur l'intelligence artificielle de Sanofi.",
      "Coordination des parties prenantes et collaboration avec les équipes métiers locales pour recueillir les besoins, valider les processus cibles et faciliter l'adoption de la solution.",
      "Élaboration du plan de déploiement et d'animation de la Community of Practice (CoP), visant à favoriser le partage des connaissances, la capitalisation des retours d'expérience et la collaboration entre les différents sites.",
      "Préparation à la conduite du changement et accompagnement des équipes dans l'appropriation de la nouvelle plateforme.",
    ],
  },
  {
    client: "Expleo Life Science",
    period: "07/2024 — 06/2025",
    category: "Life Science",
    title: "R&D d’une application mobile médicale",
    description:
      "Conception et développement d'une application mobile médicale d'aide à la détection précoce des ulcères, reposant sur l'analyse d'images médicales par des modèles d'intelligence artificielle (Computer Vision) et l'exploitation de modèles de langage (LLM).",
    role: "Product Owner / Business Analyst",
    details: [
      "Recueil et analyse des besoins métiers, animation des ateliers de cadrage et formalisation des exigences fonctionnelles sous forme de User Stories.",
      "Conception UX/UI de l'application mobile de bout en bout, réalisation des maquettes fonctionnelles et définition des parcours utilisateurs sur Figma.",
      "Définition de la vision produit, élaboration de la roadmap et priorisation des fonctionnalités selon les objectifs métiers et les contraintes techniques.",
      "Coordination des équipes de développement Front-end et Back-end (JavaScript) et des équipes Data scientists, dans le cadre du développement des fonctionnalités d'analyse d'images médicales.",
      "Pilotage du développement du produit, suivi des livrables et gestion du backlog sur GitLab.",
      "Coordination des parties prenantes internes et externes, notamment les partenaires technologiques et scientifiques (Pixacare), et animation des échanges entre les différentes équipes.",
      "Élaboration des supports de présentation, démonstrations et simulations fonctionnelles en vue de la valorisation et de la commercialisation de la solution.",
      "Gestion des ressources projet : identification des besoins en compétences, évaluation des capacités disponibles et formulation des demandes de renfort auprès des équipes concernées.",
      "Accompagnement des prises de décisions stratégiques et suivi de l'alignement entre les objectifs métiers, les exigences fonctionnelles et les contraintes techniques.",
    ],
  },
  {
    client: "Airbus",
    period: "02/2024 — 06/2024",
    category: "Life Science",
    title: "Optimisation de la gestion des bons de cannibalisation",
    description:
      "Optimisation et digitalisation du processus de gestion des bons de cannibalisation, visant à améliorer le suivi, la traçabilité et la gestion des opérations de prélèvement de pièces entre aéronefs.",
    role: "Product Owner / Business Analyst",
    details: [
      "Analyse et cartographie des processus métiers existants, identification des axes d'amélioration et formalisation des besoins fonctionnels.",
      "Rédaction des User Stories, définition des critères d'acceptation et gestion du Product Backlog sous GitLab.",
      "Animation des cérémonies Agile (Sprint Planning, Sprint Review / Demo) et coordination des échanges entre les équipes métiers et techniques.",
      "Estimation des charges fonctionnelles et priorisation des développements à travers des sessions de Planning Poker.",
      "Conception et exécution des tests d'acceptation utilisateur (UAT), validation de la conformité des livrables par rapport aux exigences fonctionnelles et suivi des anomalies.",
      "Suivi de l'avancement des développements, gestion des évolutions fonctionnelles et accompagnement des équipes dans la livraison des fonctionnalités.",
    ],
  },
  {
    client: "Kyotec Group",
    period: "02/2023 — 01/2024",
    category: "ERP",
    title: "Intégration ERP IFS Cloud",
    description:
      "Participation au projet d'intégration de l'ERP IFS Cloud, avec pour objectif la digitalisation et l'amélioration des processus métiers liés à la gestion des ventes (Sales).",
    role: "Business Analyst Junior / Consultante fonctionnelle ERP Junior",
    details: [
      "Participation aux ateliers de recueil des besoins métiers auprès des équipes commerciales et analyse des processus de gestion des ventes.",
      "Contribution à la modélisation des processus métiers (AS-IS / TO-BE) et à l'identification des besoins d'adaptation dans IFS Cloud.",
      "Rédaction des User Stories et formalisation des critères d'acceptation en collaboration avec les équipes métiers et techniques.",
      "Participation à la coordination des échanges entre les équipes métiers et les consultants intégrateurs IFS Cloud.",
      "Contribution à la préparation et à l'exécution des tests d'acceptation utilisateur (UAT), ainsi qu'au suivi des anomalies.",
      "Préparation des supports de démonstration et de formation pour faciliter la présentation de la solution aux utilisateurs.",
      "Participation à l'accompagnement des utilisateurs dans la prise en main de l'ERP et à la conduite du changement.",
      "Contribution à la définition des indicateurs clés de performance (KPI) pour le suivi de l'utilisation de la solution et des processus métiers.",
    ],
  },
  {
    client: "Trivium",
    period: "01/2023 — 03/2023",
    category: "Transformation",
    title: "Transformation des processus — Pays-Bas",
    description:
      "Analyse et optimisation des processus métiers dans le cadre d'un projet de transformation organisationnelle.",
    role: "Business Analyst Junior",
    details: [
      "Analyse des processus métiers existants (AS-IS), identification des dysfonctionnements et des axes d'amélioration.",
      "Modélisation des processus cibles (TO-BE) et proposition de pistes d'optimisation adaptées aux besoins métiers.",
      "Contribution à la rédaction du cahier des charges fonctionnel et formalisation des exigences métiers.",
    ],
  },
  {
    client: "Equans",
    period: "03/2022 — 09/2022",
    category: "Transformation",
    title: "Digitalisation des flux documentaires — France",
    outsideExpleo: true,
    description:
      "Digitalisation et automatisation des flux documentaires afin d'optimiser la gestion, le traitement et le suivi des documents internes.",
    role: "Consultante fonctionnelle Junior / Business Analyst",
    details: [
      "Recueil et analyse des besoins métiers auprès des utilisateurs et identification des opportunités de digitalisation des processus documentaires.",
      "Participation à la conception et au paramétrage de solutions No-Code / Low-Code à l'aide de Power Automate, SharePoint et KizeoForms.",
      "Définition et exécution des tests fonctionnels, vérification de la conformité des solutions développées aux besoins exprimés et suivi des anomalies.",
      "Élaboration des supports de formation et accompagnement des utilisateurs dans la prise en main des nouvelles solutions.",
      "Animation d'ateliers de présentation et de formation (Workshops) dans le cadre de l'accompagnement au changement.",
    ],
  },
  {
    client: "Engie Cofely",
    period: "04/2019 — 09/2019",
    category: "Industrie",
    title: "Pilotage de la maintenance et suivi des KPI — Maroc",
    outsideExpleo: true,
    description:
      "Mise en place de tableaux de bord et d'indicateurs clés de performance (KPI) pour améliorer le suivi des activités et l'efficacité des processus de maintenance.",
    role: "Assistante en pilotage opérationnel et suivi de la performance",
    details: [
      "Création et paramétrage de tableaux de bord Excel pour le suivi des activités de maintenance et l'analyse des indicateurs de performance.",
      "Développement de macros VBA pour automatiser la collecte, le traitement et la mise à jour des données de maintenance.",
      "Participation à la planification et à la coordination des interventions de maintenance en fonction des priorités opérationnelles et des ressources disponibles.",
      "Suivi des indicateurs de performance (KPI), analyse des écarts et contribution à l'identification des axes d'amélioration des processus de maintenance.",
    ],
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Compétences fonctionnelles & métier",
    items: [
      "Analyse et recueil des besoins métiers",
      "Analyse et modélisation des processus (AS-IS / TO-BE)",
      "Rédaction des cahiers des charges fonctionnels",
      "Rédaction des User Stories et critères d'acceptation",
      "Analyse des écarts fonctionnels (Gap Analysis)",
      "Optimisation et harmonisation des processus métiers",
      "Conception fonctionnelle et UX/UI",
      "Gestion et priorisation du backlog",
    ],
  },
  {
    number: "02",
    title: "Gestion de projet & méthodologies",
    items: [
      "Gestion de projet IT et transformation digitale",
      "Méthodologies Agile / Scrum",
      "Animation des cérémonies Agile",
      "Élaboration et suivi de roadmap",
      "Planification et suivi des livrables",
      "Coordination des équipes métiers et techniques",
      "Gestion des parties prenantes (Stakeholder Management)",
      "Conduite du changement",
      "Gestion des ressources projet",
    ],
  },
  {
    number: "03",
    title: "Tests & qualité",
    items: [
      "Définition de stratégies et scénarios de tests",
      "Tests fonctionnels",
      "Tests d'acceptation utilisateur (UAT)",
      "Recette fonctionnelle",
      "Suivi et gestion des anomalies",
      "Validation de la conformité fonctionnelle",
    ],
  },
  {
    number: "04",
    title: "Transformation digitale & technologies",
    items: [
      "Déploiement de solutions digitales",
      "Intégration ERP (IFS Cloud)",
      "Solutions No-Code / Low-Code",
      "Automatisation des processus métiers",
      "Intelligence artificielle et solutions basées sur les LLM",
      "Digitalisation des flux documentaires",
      "Analyse de données et suivi de la performance",
    ],
  },
  {
    number: "05",
    title: "Outils & logiciels",
    items: [
      "Gestion de projet — Jira, GitLab",
      "ERP — IFS Cloud",
      "Automatisation — Power Automate",
      "Gestion documentaire — SharePoint",
      "Digitalisation — KizeoForms",
      "Data & Reporting — Excel avancé, VBA",
      "Conception — Figma, outils de maquettage",
      "Bureautique — PowerPoint, Excel",
    ],
  },
  {
    number: "06",
    title: "Compétences relationnelles",
    items: [
      "Communication et esprit de synthèse",
      "Esprit analytique et résolution de problèmes",
      "Coordination et travail en équipe",
      "Adaptabilité et polyvalence",
      "Autonomie et prise d'initiative",
      "Gestion des priorités",
      "Travail dans un environnement multiculturel",
      "Animation d'ateliers et de réunions",
    ],
  },
];

export default function App() {
  const [filter, setFilter] = useState("Tous");
  const [openMission, setOpenMission] = useState(0);
  const [isPrinting, setIsPrinting] = useState(false);
  const visibleMissions =
    filter === "Tous" ? missions : missions.filter((mission) => mission.category === filter);

  const downloadCvAsPdf = () => {
    setIsPrinting(true);
    window.setTimeout(() => {
      const previousTitle = document.title;
      document.title = "CV-Chaymae-El-Abbadi";
      window.print();
      document.title = previousTitle;
      setIsPrinting(false);
    }, 100);
  };

  return (
    <main>
      <header className="hero" id="accueil">
        <nav className="nav shell" aria-label="Navigation principale">
          <a className="monogram" href="#accueil" aria-label="Accueil">
            CE
          </a>
          <div className="nav-links">
            <a href="#expertise">Expertise</a>
            <a href="#parcours">Parcours</a>
            <a href="#formation">Formation</a>
          </div>
          <a className="nav-contact" href="mailto:chaymae.elabbadi@gmail.com">
            Me contacter <Icon name="arrow" size={16} />
          </a>
        </nav>

        <div className="hero-content shell">
          <div className="hero-kicker">
            <span /> Curriculum vitae · 2026
          </div>
          <h1>
            Chaymae
            <br />
            <em>El-Abbadi</em>
          </h1>
          <p className="hero-role">
            Product Owner <span>·</span> Business Analyst
            <em>Transformation digitale</em>
          </p>
          <div className="hero-contacts">
            <a href="mailto:chaymae.elabbadi@gmail.com">
              <Icon name="mail" size={17} />
              chaymae.elabbadi@gmail.com
            </a>
            <a href="tel:+33666713815">
              <Icon name="phone" size={17} />
              +33 6 66 71 38 15
            </a>
            <span>
              <Icon name="map" size={17} />
              Île-de-France, France
            </span>
            <a href="https://linkedin.com/in/chaymae-el-abbadi" target="_blank" rel="noreferrer">
              <Icon name="linkedin" size={17} />
              LinkedIn
            </a>
          </div>
          <figure className="hero-portrait">
            <img src="/chaymae-el-abbadi.jpeg" alt="Portrait de Chaymae El-Abbadi" />
          </figure>
        </div>
        <div className="hero-index" aria-hidden="true">
          01
        </div>
        <a className="scroll-cue" href="#expertise">
          <span>Découvrir</span>
          <i>
            <Icon name="chevron" size={16} />
          </i>
        </a>
      </header>

      <section className="intro shell" id="expertise">
        <div className="section-label">Mon approche</div>
        <div className="intro-copy">
          <h2>
            Faire dialoguer le métier, la technologie <em>et les usages.</em>
          </h2>
          <p className="lead">
            Consultante digitale chez Expleo, j’accompagne depuis près de 4 ans des des
            organisations dans leurs projets de transformation, l'optimisation des processus métiers
            et le déploiement de solutions digitales. Compétences en analyse fonctionnelle, gestion
            de projet, coordination des parties prenantes et conduite du changement.
          </p>
        </div>
      </section>

      <section className="skills-section shell">
        <div className="skills-head">
          <div className="section-label" style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}>
            Compétences
          </div>
        </div>
        <div className="skills">
          {skillGroups.map((skill) => (
            <article className="skill-card" key={skill.number}>
              <span>{skill.number}</span>
              <h3>{skill.title}</h3>
              <ul>
                {skill.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="skill-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="experience shell" id="parcours">
        <div className="experience-head">
          <div>
            <div className="section-label">Expérience</div>
            <h2>
              Missions à fort <em>impact</em>
            </h2>
          </div>
          <div className="filter-row" aria-label="Filtrer les expériences">
            {["Tous"].map((item) => (
              <button
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="company-feature">
          <div className="company-year">
            01/2023
            <br />
            <span>Présent</span>
          </div>
          <div>
            <p className="eyebrow">Expleo Group · France</p>
            <h3>Consultante digitale</h3>
          </div>
          <p>
            Projets de transformation digitale auprès de clients industriels et technologiques, en
            environnements Agile et internationaux.
          </p>
        </div>

        <div className="mission-list">
          {visibleMissions.map((mission, visibleIndex) => {
            const index = missions.indexOf(mission);
            const isOpen = isPrinting || openMission === index;
            return (
              <Fragment key={mission.client}>
                <article className={`mission ${isOpen ? "open" : ""}`}>
                  {(isPrinting ||
                    (mission.client !== "Engie Cofely" && mission.client !== "Equans")) && (
                    <button
                      onClick={() => setOpenMission(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span className="mission-period">{mission.period}</span>
                      <span className="mission-main">
                        <small>{mission.client}</small>
                        {mission.title}
                      </span>
                      <span className="mission-toggle">+</span>
                    </button>
                  )}
                  {isOpen && (
                    <div className="mission-details">
                      {mission.description && (
                        <p className="mission-description">
                          <strong>Projet:</strong> {mission.description}
                        </p>
                      )}
                      {mission.role && (
                        <p className="mission-role">
                          <strong>Rôle :</strong> {mission.role}
                        </p>
                      )}
                      {mission.details.map((detail, detailIndex) => (
                        <p
                          className={
                            mission.client === "Expleo Life Science" && detailIndex === 6
                              ? "mission-detail-highlight"
                              : undefined
                          }
                          key={detail}
                        >
                          <Icon name="check" size={16} />
                          {detail}
                        </p>
                      ))}
                    </div>
                  )}
                </article>
              </Fragment>
            );
          })}
        </div>

        <div className="company-feature previous-company">
          <div className="company-year">03/2022 - 09/2022</div>
          <div>
            <p className="eyebrow">EUANQ · France</p>
            <h3>Stage- Digitalisation des flux documentaires</h3>
          </div>
          <div
            style={{
              gridColumn: "1 / -1",
              paddingTop: "24px",
              borderTop: "1px solid var(--line)",
            }}
          >
            <p style={{ marginBottom: "12px" }}>
              <strong>Projet:</strong> Digitalisation et automatisation des flux documentaires afin
              d'optimiser la gestion, le traitement et le suivi des documents internes.
            </p>
            <p style={{ marginBottom: "16px" }}>
              <strong>Rôle :</strong> Ingénieure méthode
            </p>
            <ul
              style={{
                display: "grid",
                gap: "10px",
                paddingLeft: "18px",
                listStyle: "disc",
                color: "#667086",
                fontSize: "12px",
                lineHeight: 1.65,
              }}
            >
              <li>
                Recueil et analyse des besoins métiers et identification des opportunités de
                digitalisation des processus documentaires.
              </li>
              <li>
                Conception et paramétrage de solutions No-Code / Low-Code avec Power Automate,
                SharePoint et KizeoForms.
              </li>
              <li>
                Définition et exécution des tests fonctionnels, contrôle de conformité et suivi des
                anomalies.
              </li>
              <li>
                Élaboration des supports de formation et accompagnement des utilisateurs dans la
                prise en main des solutions.
              </li>
              <li>
                Animation d'ateliers de présentation et de formation dans le cadre de
                l'accompagnement au changement.
              </li>
            </ul>
          </div>
        </div>

        <div className="company-feature previous-company">
          <div className="company-year">04/2019-09/2019</div>
          <div>
            <p className="eyebrow">ENGIE COFELY ·MAROC</p>
            <h3>Stage - <strong>Pilotage de la performance</strong></h3>
          </div>
          <div
            style={{
              gridColumn: "1 / -1",
              paddingTop: "24px",
              borderTop: "1px solid var(--line)",
            }}
          >
            <p style={{ marginBottom: "12px" }}>
              <strong>Projet:</strong> Mise en place de tableaux de bord et d'indicateurs clés de
              performance (KPI) pour améliorer le suivi des activités et l'efficacité des processus
              de maintenance.
            </p>
            <p style={{ marginBottom: "16px" }}>
              <strong>Rôle :</strong> Ingénieure méthode
            </p>
            <ul
              style={{
                display: "grid",
                gap: "10px",
                paddingLeft: "18px",
                listStyle: "disc",
                color: "#667086",
                fontSize: "12px",
                lineHeight: 1.65,
              }}
            >
              <li>
                Création et paramétrage de tableaux de bord Excel pour le suivi des activités de
                maintenance et l'analyse des indicateurs de performance.
              </li>
              <li>
                Développement de macros VBA pour automatiser la collecte, le traitement et la mise à
                jour des données de maintenance.
              </li>
              <li>
                Participation à la planification et à la coordination des interventions de
                maintenance selon les priorités opérationnelles et les ressources disponibles.
              </li>
              <li>
                Suivi des KPI, analyse des écarts et contribution à l'identification des axes
                d'amélioration des processus de maintenance.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="education" id="formation">
        <div className="shell">
          <div className="education-head">
            <div className="section-label light">Formation & certifications</div>
            <h2>
              Apprendre en continu,
              <br />
              <em>évoluer toujours.</em>
            </h2>
          </div>
          <div className="education-grid">
            <div className="education-panel" style={{ border: "none" }}>
              <h3>Parcours académique</h3>
              <article>
                <time>2022</time>
                <div>
                  <strong>Master — Ingénierie des Systèmes Complexes</strong>
                  <p>UFR MIM · Université de Lorraine</p>
                </div>
              </article>
              <article>
                <time>2021</time>
                <div>
                  <strong>
                    Diplôme d’ingénieur — Management & Pilotage des Systèmes Industriels
                  </strong>
                  <p>ENSA Tanger</p>
                </div>
              </article>
              <article>
                <time>2018</time>
                <div>
                  <strong>Licence — Génie industriel</strong>
                  <p>FST Tanger</p>
                </div>
              </article>
            </div>
            <div className="education-panel">
              <h3>Certifications</h3>
              <ul>
                <li>
                  <Icon name="check" size={17} />
                  <span>
                    <strong>SAFe® 6.0</strong> Product Owner / Product Manager
                  </span>
                </li>
                <li>
                  <Icon name="check" size={17} />
                  <span>
                    <strong>IFS Academy</strong> Business Value Engineering & Cloud Essentials
                  </span>
                </li>
                <li>
                  <Icon name="check" size={17} />
                  <span>
                    <strong>Udemy</strong> Agile Scrum Master & Design Thinking
                  </span>
                </li>
                <li className="pending">
                  <span className="loader" />
                  <span>
                    <strong>PMP®</strong> En cours
                  </span>
                </li>
              </ul>
            </div>
            <div className="education-panel language-panel">
              <h3>Langues</h3>
              <div className="languages">
                <span>
                  Français <strong>C2</strong>
                </span>
                <span>
                  Anglais <strong>C1</strong>
                </span>
                <span>
                  Arabe <strong>Maternelle</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="shell">
          <p className="eyebrow">Un projet, une opportunité, une conversation ?</p>
          <h2>
            Construisons quelque chose
            <br />
            <em>d’utile ensemble.</em>
          </h2>
          <a className="mail-link" href="mailto:chaymae.elabbadi@gmail.com">
            chaymae.elabbadi@gmail.com <Icon name="arrow" size={28} />
          </a>
          <div className="footer-bottom">
            <div className="footer-links">
              <a href="tel:+33667113815">
                <Icon name="phone" /> +33 6 66 71 38 15
              </a>
              <a href="https://linkedin.com/in/chaymae-el-abbadi" target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> LinkedIn
              </a>
            </div>
            <div className="footer-actions">
              <button type="button" onClick={downloadCvAsPdf}>
                <Icon name="download" /> Télécharger mon CV
              </button>
              <span>© 2026 Chaymae El-Abbadi</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
