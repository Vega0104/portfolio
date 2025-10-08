import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, ParamMap, Router, RouterModule } from '@angular/router';

type Category = 'technique' | 'non-technique';

interface Anecdote { title: string; context: string; action: string; result: string; link?: string; }
interface Article {
  definition: string;
  proofs: Anecdote[];
  selfCritique: { mastery: string; pace: string; hindsight: string; };
  evolution: { roadmap: string; training: string; };
  realizations: { label: string; link?: string }[];
}
interface Skill {
  id: string;
  slug: string;
  title: string;
  icon: string;
  isImage?: boolean;
  colorClass: string;
  category: Category;
  level: number;
  short: string;
  article: Article;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Sous-menu
  submenu = [
    { label: 'Angular', link: '/skills/angular' },
    { label: 'Flask', link: '/skills/flask' },
    { label: 'GitLab', link: '/skills/gitlab' },
    { label: 'Tailwind CSS', link: '/skills/tailwind' },
    { label: 'Agile', link: '/skills/agile' },
    { label: 'Démonstration client', link: '/skills/demo-client' },
    { label: 'Atelier de conception', link: '/skills/atelier-conception' },
    { label: 'Atelier UX', link: '/skills/atelier-ux' },
    { label: 'Autonomie', link: '/skills/autonomie' },

  ];

  // Données
  skills: Skill[] = [
    {
      id: 'angular',
      slug: 'angular',
      title: 'Angular',
      isImage: true,
      icon: 'assets/logo/angular.png',
      colorClass: 'text-red-400',
      category: 'technique',
      level: 4,
      short: 'Framework frontend moderne pour applications web robustes et scalables.',
      article: {
        definition: `Angular est un framework TypeScript développé par Google pour construire des applications web single-page (SPA) performantes et maintenables. Je l'ai découvert pendant mon Bachelor où j'étais davantage concentré sur React, mais je gardais un œil sur son évolution. C'est lors de ma formation ISCOD et mon alternance chez GE Healthcare que j'ai vraiment plongé dans l'écosystème Angular.

Après 2 ans de pratique intensive, notamment sur Angular 17 avec les nouveaux standalone components et signals, j'apprécie particulièrement sa structure opinionnée qui facilite la collaboration en équipe et sa robustesse pour des applications complexes comme celles du domaine médical.`,

        proofs: [
          {
            title: 'Feature "Peak Enhancement" - Application PeakOp',
            context: 'Développement d\'une nouvelle fonctionnalité pour une application tablette utilisée en parallèle des systèmes d\'imagerie médicale GE Healthcare. L\'objectif était de permettre aux médecins de générer automatiquement une image stackée faisant ressortir tous les vaisseaux durant une phase d\'injection de produit de contraste.',
            action: 'Création d\'un workflow complet respectant les maquettes UX : routing multi-étapes avec gestion d\'état, services dédiés pour la communication avec le backend d\'imagerie, guards pour sécuriser l\'accès aux différentes phases, interceptors HTTP pour la gestion automatique des tokens JWT, et intégration avec l\'API d\'acquisition d\'images.',
            result: 'Feature testée et validée lors de démos avec des médecins radiologues. Workflow intuitif qui améliore significativement leur capacité à visualiser la vascularisation en un coup d\'œil. Actuellement en phase de déploiement production.',
            link: '/projects/peakop'
          },
          {
            title: 'Portfolio Angular 17',
            context: 'Création d\'un portfolio moderne pour présenter mes compétences et projets, en exploitant les dernières fonctionnalités d\'Angular 17.',
            action: 'Architecture 100% standalone components, routing dynamique avec paramètres (:slug), signals et computed pour la réactivité, système de modal accessible, navigation contextuelle, et intégration d\'EmailJS pour le formulaire de contact.',
            result: 'Application performante, maintenable et démonstrative de ma maîtrise d\'Angular 17. Code structuré et prêt pour de futures évolutions.',
            link: '/projects/portfolio'
          },
          {
            title: 'Projets d\'apprentissage multiples',
            context: 'Réalisation de nombreux petits projets pour assimiler les concepts fondamentaux d\'Angular : composants, services, routing, forms, HTTP.',
            action: 'Projets variés incluant un dashboard crypto (en cours), une application de gestion de tâches, et divers POC pour tester des patterns spécifiques.',
            result: 'Montée en compétence rapide et progressive, construction d\'une base solide sur les fondamentaux du framework.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 4/5 - Compétence centrale dans mon stack. Je maîtrise bien l\'architecture Angular (services, injection de dépendances, routing), la communication HTTP avec interceptors, l\'authentification JWT, et les nouveautés d\'Angular 17 (standalone, signals). Points à renforcer : RxJS avancé (gestion complexe de streams), tests unitaires/e2e systématiques, et optimisations de performance (OnPush, lazy loading avancé).',
          pace: 'Apprentissage rapide grâce à la pratique intensive en alternance (2 ans). La structure opinionnée d\'Angular facilite l\'apprentissage progressif. Je combine formation théorique (cours ISCOD) et pratique quotidienne sur des projets réels complexes dans le domaine médical.',
          hindsight: 'Avec le recul, j\'aurais dû structurer le routing de manière plus modulaire dès le début sur certains projets, et mettre en place des tests unitaires plus tôt plutôt qu\'en fin de développement. J\'aurais aussi gagné du temps en utilisant OnPush change detection strategy dès le départ pour optimiser les performances.'
        },

        evolution: {
          roadmap: 'Court terme : approfondir RxJS (operators avancés, gestion de memory leaks), mettre en place une stack de tests solide (Jest + Cypress). Moyen terme : maîtriser les patterns d\'architecture scalable (feature modules, DDD), explorer le state management avancé avec Signals, et optimiser systématiquement les performances (lazy loading, preloading strategies).',
          training: 'Documentation officielle Angular (notamment sur les signals et la nouvelle stack), Angular University pour les concepts avancés, blogs de la core team (Minko Gechev), et projets personnels pour expérimenter (dashboard crypto avec state management complexe). Formation continue via les meetups et veille technologique.'
        },

        realizations: [
          { label: 'Application PeakOp - GE Healthcare', link: '/projects/peakop' },
          { label: 'Portfolio Angular 17', link: '/projects/portfolio' },
          { label: 'Dashboard Crypto (en cours)' },
          { label: 'Projet MPMT - École' }
        ]
      }
    },
    {
      id: 'flask',
      slug: 'flask',
      title: 'Flask',
      isImage: true,
      icon: 'assets/logo/Flask.png',
      colorClass: 'text-blue-400',
      category: 'technique',
      level: 3,
      short: 'Micro-framework Python pour APIs REST et prototypage rapide.',
      article: {
        definition: `Flask est un micro-framework Python léger et flexible que j'utilise depuis 1 an, principalement dans mon contexte professionnel chez GE Healthcare. Je l'ai choisi pour sa simplicité d'installation, sa légèreté, sa configuration rapide et sa capacité à s'intégrer facilement avec des environnements CUDA pour le traitement d'images médicales.

Flask est idéal pour créer rapidement des APIs REST et des prototypes fonctionnels sans la lourdeur de frameworks plus opinionnés comme Django. Sa flexibilité permet de structurer le projet selon les besoins spécifiques, notamment pour l'intégration d'algorithmes de traitement d'images et la communication avec des systèmes d'imagerie médicale.`,

        proofs: [
          {
            title: 'Backend outil d\'ingénierie - Chaîne d\'imagerie médicale',
            context: 'Développement d\'un outil web d\'ingénierie pour simuler la chaîne image sur des cas patients réels. L\'objectif était de permettre aux ingénieurs de "jouer" avec les paramètres de la chaîne d\'acquisition en live, de visualiser immédiatement l\'impact, et de sauvegarder les configurations optimales.',
            action: 'Création complète d\'une API REST Flask : endpoints pour la manipulation des paramètres d\'acquisition, intégration d\'algorithmes de traitement d\'image (PIL), authentification utilisateur, gestion des sessions, communication avec base de données SQLAlchemy pour la sauvegarde des paramètres, et déploiement avec Gunicorn. Utilisation de Flask-CORS pour l\'intégration avec le frontend Angular.',
            result: 'Prototype validé et déployé en production. Temps de développement : 1 an. Feedback très positif de l\'équipe avec une volonté exprimée d\'intégrer d\'autres modalités d\'imagerie. L\'outil est devenu une référence interne pour les tests et validations de la chaîne image.',
            link: '/projects/imaging-tool'
          },
          {
            title: 'API Backend - Application tablette PeakOp',
            context: 'Développement du backend pour l\'application tablette utilisée en parallèle des systèmes d\'imagerie médicale.',
            action: 'Création d\'une API REST complète avec Flask : gestion de l\'authentification JWT, endpoints pour la communication avec le système d\'acquisition d\'images, sauvegarde des paramètres utilisateur en base de données, intégration d\'algorithmes de traitement d\'image, et gestion des sessions utilisateur.',
            result: 'API robuste et performante supportant les opérations critiques en temps réel. Intégration réussie avec le frontend Angular et le système d\'imagerie GE Healthcare.'
          },
          {
            title: 'PoC Visionneuse d\'imagerie médicale',
            context: 'Prototype d\'application web pour visualiser rapidement des séquences d\'imagerie médicale, faciliter les revues d\'images, faire des démos clients et recueillir du besoin terrain.',
            action: 'Backend Flask avec templating Jinja2 pour les vues, API REST pour la navigation dans les séquences DICOM, traitement d\'images avec PIL/Pillow, et déploiement Gunicorn.',
            result: 'PoC validé et utilisé comme base pour un projet plus large. Outil apprécié pour sa rapidité de mise en œuvre et sa flexibilité pour les démos client.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 3/5 - Bonne maîtrise pragmatique. Points forts : routing et organisation des endpoints, création d\'APIs REST complètes (CRUD), configuration multi-environnements, intégration SQLAlchemy pour la persistance, et déploiement avec Gunicorn. Points à améliorer : architecture scalable pour grosses applications (blueprints, factory pattern), tests unitaires systématiques avec pytest, gestion avancée de la sécurité (CORS, CSRF, injections SQL), optimisations de performance, et programmation asynchrone.',
          pace: 'Apprentissage rapide par la pratique en contexte professionnel. Flask est suffisamment simple pour être productif rapidement, mais assez flexible pour des cas d\'usage complexes. Accompagnement par mes tuteurs qui maîtrisaient la technologie, ce qui a facilité la montée en compétence.',
          hindsight: 'Avec le recul, j\'aurais dû mieux séparer les responsabilités dès le début (API pure vs templating Jinja2) pour améliorer la maintenabilité. J\'aurais aussi gagné du temps en mettant en place des tests unitaires dès le début plutôt qu\'en validation finale. Enfin, j\'aurais dû documenter l\'API avec Swagger/OpenAPI dès le départ pour faciliter l\'intégration frontend.'
        },

        evolution: {
          roadmap: 'Court terme : approfondir l\'architecture Flask avec blueprints et factory pattern pour des applications plus scalables, mettre en place une stack de tests complète avec pytest et coverage. Moyen terme : explorer FastAPI pour bénéficier du support natif de l\'asynchrone et de la validation automatique avec Pydantic, renforcer mes compétences en sécurité (authentification avancée, rate limiting), et maîtriser le déploiement moderne avec Docker et CI/CD.',
          training: 'Documentation officielle Flask et FastAPI pour comparer les approches, tutoriels sur l\'architecture avancée (Miguel Grinberg), formation pytest pour les tests, et projets personnels pour expérimenter FastAPI sur des cas d\'usage async. Veille active sur les bonnes pratiques de sécurité des APIs REST.'
        },

        realizations: [
          { label: 'Backend outil ingénierie - GE Healthcare', link: '/projects/imaging-tool' },
          { label: 'API Backend PeakOp', link: '/projects/peakop' },
          { label: 'PoC Visionneuse imagerie médicale' }
        ]
      }
    },
    {
      id: 'gitlab',
      slug: 'gitlab',
      title: 'GitLab',
      isImage: true,
      icon: 'assets/logo/gitlab.png',
      colorClass: 'text-orange-400',
      category: 'technique',
      level: 3,
      short: 'Plateforme de versioning Git et collaboration en équipe.',
      article: {
        definition: `GitLab est la plateforme de gestion de code source et de collaboration utilisée chez GE Healthcare. Je l'ai découvert durant ma formation à l'école où j'utilisais plutôt GitHub, puis j'ai basculé vers GitLab en alternance où il est imposé comme outil standard.

GitLab centralise le versioning Git, les merge requests, le suivi des issues, et offre des fonctionnalités de CI/CD intégrées. En tant qu'alternant, je l'utilise quotidiennement pour versionner mon code, collaborer avec l'équipe, et contribuer aux projets Angular et Flask du département.`,

        proofs: [
          {
            title: 'Workflow quotidien - Projets GE Healthcare',
            context: 'Utilisation quotidienne de GitLab pour tous les projets de l\'alternance : application PeakOp (Angular + Flask), outils d\'ingénierie, et prototypes. Nécessité de suivre les pratiques de l\'équipe et de collaborer efficacement sur une base de code partagée.',
            action: 'Gestion de branches feature pour chaque développement, création de merge requests régulières, résolution de conflits Git lors de développements parallèles, réception et intégration de feedbacks lors des code reviews, et utilisation des issues pour tracker les tâches sur des projets collectifs en cours.',
            result: 'Intégration fluide dans le workflow de l\'équipe. Capacité à travailler en parallèle sur le même projet sans blocage, code versionné proprement avec historique clair. Apprentissage des bonnes pratiques de collaboration via les retours des seniors lors des code reviews.'
          },
          {
            title: 'Gestion de branches - Projets collaboratifs',
            context: 'Travail en équipe sur l\'application PeakOp et les outils internes nécessitant une gestion rigoureuse des branches (feature branches, develop, main) pour éviter les conflits et faciliter l\'intégration.',
            action: 'Création systématique de branches feature pour chaque nouvelle fonctionnalité, synchronisation régulière avec la branche develop, résolution des conflits de merge, et respect du workflow Git imposé par l\'équipe.',
            result: 'Code organisé et traçable. Historique Git clair facilitant le debugging et la compréhension de l\'évolution du projet. Moins de conflits grâce à des commits fréquents et bien découpés.'
          },
          {
            title: 'Initiation CI/CD - Tests automatiques',
            context: 'Exposition aux pipelines GitLab CI/CD existantes sur les projets de l\'entreprise. Observation et compréhension du fonctionnement des tests automatiques lancés à chaque push.',
            action: 'Utilisation des pipelines configurées par les seniors pour valider mon code, lecture de fichiers `.gitlab-ci.yml` pour comprendre les étapes (lint, tests unitaires, build), et correction des erreurs détectées automatiquement avant merge.',
            result: 'Sensibilisation à l\'importance de la CI/CD pour la qualité du code. Détection précoce d\'erreurs de lint ou de tests cassés avant qu\'elles n\'atteignent la branche principale.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 3/5 - Utilisation quotidienne solide mais sans expertise avancée. Points forts : gestion des branches et workflow Git (feature branches, develop, main), création et gestion de merge requests, résolution de conflits de base, et compréhension du fonctionnement des pipelines CI existantes. Points à améliorer : création autonome de pipelines CI/CD complexes, optimisation des builds, configuration avancée des runners, templates CI réutilisables, et fonctionnalités avancées comme SAST/DAST ou les déploiements progressifs.',
          pace: 'Apprentissage progressif par la pratique quotidienne en entreprise. Passage de GitHub (à l\'école) à GitLab (en alternance) sans difficulté majeure grâce aux fondamentaux Git déjà acquis. Montée en compétence continue via l\'observation des pratiques de l\'équipe et les retours lors des code reviews.',
          hindsight: 'Avec le recul, j\'aurais dû davantage explorer la documentation GitLab CI/CD pour comprendre en profondeur les pipelines utilisées dans les projets. J\'aurais aussi pu être plus proactif dans les code reviews pour apprendre des patterns utilisés par les seniors. Enfin, j\'aurais aimé créer mes propres pipelines CI sur des projets personnels pour gagner en autonomie.'
        },

        evolution: {
          roadmap: 'Court terme : approfondir la création de pipelines CI/CD en créant des `.gitlab-ci.yml` pour mes projets personnels (portfolio, dashboard crypto), maîtriser les conventions de commit (Conventional Commits), et explorer les templates de merge requests. Moyen terme : comprendre et mettre en place des pipelines multi-stages (dev, staging, prod), explorer les fonctionnalités de sécurité automatique (SAST/DAST), et optimiser les temps de build avec cache et parallélisation.',
          training: 'Documentation officielle GitLab CI/CD pour comprendre les concepts avancés, tutoriels pratiques pour créer des pipelines de A à Z, exploration de projets open-source sur GitLab pour voir des exemples réels, et mise en pratique sur mes projets personnels. Objectif : passer d\'utilisateur à créateur de pipelines CI/CD.'
        },

        realizations: [
          { label: 'Workflow quotidien - Projets GE Healthcare' },
          { label: 'Contributions aux projets PeakOp et outils ingénierie' },
          { label: 'Projets collaboratifs avec issues et MR' }
        ]
      }
    },
    {
      id: 'tailwind',
      slug: 'tailwind',
      title: 'Tailwind CSS',
      isImage: true,
      icon: 'assets/logo/tailwindcss.svg',
      colorClass: 'text-cyan-400',
      category: 'technique',
      level: 4,
      short: 'Framework CSS utility-first pour un développement frontend rapide et moderne.',
      article: {
        definition: `Tailwind CSS est un framework CSS utility-first que j'utilise depuis 2 ans, d'abord découvert sur des projets personnels puis adopté dans certains contextes professionnels. Contrairement à Bootstrap que j'utilisais avant, Tailwind propose une approche par classes utilitaires (spacing, colors, flexbox) plutôt que des composants pré-stylés.

J'apprécie particulièrement Tailwind pour sa modernité, sa rapidité de développement, et sa cohérence de design. L'approche utility-first permet de styler directement dans le HTML sans avoir à inventer des noms de classes CSS, et le responsive design devient naturel avec les préfixes md:, lg:, xl:.`,

        proofs: [
          {
            title: 'Portfolio Angular 17',
            context: 'Création d\'un portfolio moderne pour présenter mes projets et compétences, avec un design épuré et des effets visuels modernes (glassmorphism, gradients, transitions).',
            action: 'Utilisation complète de Tailwind CSS : utility classes pour le layout (flexbox, grid), responsive design avec breakpoints, custom classes réutilisables (glass-effect, btn-primary, gradient-text) définies avec @apply, configuration personnalisée dans tailwind.config.js pour les couleurs et espacements, et effets interactifs (hover:scale, transitions fluides).',
            result: 'Design cohérent et professionnel avec une palette de couleurs harmonieuse (cyan, purple, green). Code CSS minimal grâce au tree-shaking automatique. Développement rapide et maintenable grâce aux utility classes. Portfolio responsive et moderne qui met en valeur mes compétences frontend.',
            link: '/projects/portfolio'
          },
          {
            title: 'Visionneuse d\'imagerie médicale avec dark mode',
            context: 'Développement d\'une application de visualisation d\'images médicales nécessitant un mode sombre pour le confort visuel des radiologues dans les salles peu éclairées.',
            action: 'Intégration de Tailwind CSS avec support du dark mode (dark:bg-slate-900, dark:text-white), système de composants réutilisables pour les contrôles d\'interface, et responsive design pour tablettes. Création d\'un design system cohérent avec des custom classes.',
            result: 'Interface claire et professionnelle adaptée au contexte médical. Toggle dark/light mode fonctionnel apprécié par les utilisateurs. Développement accéléré grâce aux utility classes.'
          },
          {
            title: 'Dashboard crypto (projet perso)',
            context: 'Projet personnel pour suivre des crypto-monnaies avec affichage de données en temps réel, graphiques et tableaux.',
            action: 'Utilisation de Tailwind pour créer une interface dashboard moderne : cards avec glassmorphism, grids responsives pour les widgets, tables stylisées, et effets de hover sur les éléments interactifs.',
            result: 'Interface dashboard moderne et responsive. Bonne expérience d\'apprentissage pour maîtriser les layouts complexes avec Tailwind.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 4/5 - Bonne maîtrise des fondamentaux et utilisation quotidienne efficace. Points forts : utility classes de base (spacing, colors, typography), responsive design avec breakpoints, flexbox et grid, hover/focus states, création de custom classes réutilisables avec @apply, et configuration de tailwind.config.js. Points à améliorer : animations complexes avec plugins, optimisation avancée du build, création de plugins custom, et workflow design system complet (Figma to Tailwind).',
          pace: 'Apprentissage rapide grâce à l\'approche intuitive de Tailwind. La transition depuis Bootstrap a été fluide, et la documentation officielle est excellente. Montée en compétence progressive sur plusieurs projets personnels avant adoption en contexte professionnel.',
          hindsight: 'Avec le recul, j\'aurais dû mieux organiser mes custom classes dès le début (créer un fichier components.css dédié) plutôt que de les disperser. J\'aurais aussi pu investir plus de temps dans la configuration des design tokens (colors, spacing) pour une cohérence encore meilleure. Enfin, documenter mes patterns réutilisables aurait facilité la maintenance.'
        },

        evolution: {
          roadmap: 'Court terme : approfondir le dark mode avancé (toggle persistant, transitions), explorer les animations avec Tailwind plugins (animate.css integration), et maîtriser Headless UI pour des composants accessibles. Moyen terme : créer un véritable design system réutilisable avec tokens bien définis, explorer le workflow Figma to Tailwind pour collaborer avec des designers, et éventuellement tester Tailwind UI (composants premium) pour des projets plus ambitieux.',
          training: 'Documentation officielle Tailwind (référence principale), Tailwind CSS YouTube channel pour les tips avancés, Tailwind Play pour expérimenter rapidement, et analyse de designs modernes (Dribbble, Awwwards) pour améliorer mon sens du design. Pratique continue sur des projets personnels pour explorer de nouvelles fonctionnalités.'
        },

        realizations: [
          { label: 'Portfolio Angular 17', link: '/projects/portfolio' },
          { label: 'Visionneuse imagerie médicale - GE Healthcare' },
          { label: 'Dashboard crypto (en cours)', link: '/projects/crypto-dashboard' }
        ]
      }
    },
    {
      id: 'google-charts',
      slug: 'google-charts',
      title: 'Google Charts',
      isImage: true,
      icon: 'assets/logo/googlechart.png',
      colorClass: 'text-blue-500',
      category: 'technique',
      level: 3,
      short: 'Bibliothèque de visualisation de données pour dashboards interactifs.',
      article: {
        definition: `Google Charts est une bibliothèque JavaScript de visualisation de données que j'ai utilisée pour créer un dashboard analytique chez GE Healthcare. Face au besoin de visualiser des données issues des systèmes d'imagerie médicale de la base installée, j'ai choisi Google Charts pour sa simplicité d'implémentation, sa documentation claire, et son large éventail de types de graphiques prêts à l'emploi.

Comparé à D3.js qui nécessite un développement bas niveau, Google Charts offre un bon équilibre entre facilité d'utilisation et personnalisation suffisante pour des besoins business standards. L'intégration avec Angular est fluide et les performances sont adaptées à des dashboards avec rafraîchissement périodique des données.`,

        proofs: [
          {
            title: 'Dashboard analytique - Base installée GE Healthcare',
            context: 'Création d\'un dashboard pour les équipes IQ (Image Quality) et IB (Installed Base) afin de visualiser les tendances et patterns sur la base installée de systèmes d\'imagerie médicale. Nécessité d\'avoir une vue d\'ensemble exploitable des données système (angulation, dose de rayons X, épaisseur patient, temps de fluoro/enregistrement de procédures) pour identifier des anomalies, optimiser les protocoles, et prendre des décisions data-driven.',
            action: 'Intégration de Google Charts dans une application Angular : implémentation de line charts pour les tendances temporelles, bar/column charts pour les comparaisons entre systèmes, pie charts pour les répartitions de procédures, et autres visualisations selon les besoins. Configuration d\'interactions (tooltips détaillés, zoom), responsive design pour différents écrans, et pipeline de mise à jour des données via parsing de fichiers CSV générés à partir des logs système.',
            result: 'Dashboard opérationnel offrant une vue d\'ensemble claire des tendances de la base installée. Amélioration significative de la visualisation des données par rapport aux tableaux Excel statiques précédents. Aide concrète à la prise de décision pour les équipes IQ et IB. Feedback positif avec demande d\'extension à d\'autres sources de données (en attente de contrats de collecte business).',
            link: '/projects/dashboard'
          },
          {
            title: 'Visualisation multi-types de données médicales',
            context: 'Besoin de visualiser différents types de données médicales et système avec des graphiques adaptés à chaque métrique pour faciliter l\'analyse.',
            action: 'Utilisation de l\'ensemble de la palette Google Charts : courbes pour les évolutions temporelles (dose cumulée, durée de procédures), barres pour les comparaisons inter-systèmes, camemberts pour les répartitions (types de procédures, modalités d\'examen), et autres types selon la nature des données. Personnalisation des couleurs, axes, et légendes pour une lisibilité optimale.',
            result: 'Visualisations adaptées à chaque type de donnée. Interface intuitive permettant aux non-techniciens (médecins, ingénieurs qualité) de rapidement identifier les insights. Graphiques responsive s\'adaptant aux différents formats d\'écran (desktop, tablette).'
          },
          {
            title: 'Pipeline de données CSV vers visualisation',
            context: 'Les données système sont extraites périodiquement sous forme de logs puis converties en CSV. Nécessité d\'un pipeline automatisé pour alimenter les graphiques.',
            action: 'Développement d\'un système de parsing CSV en Angular, transformation des données au format attendu par Google Charts, et rafraîchissement des visualisations lors de la mise à jour des fichiers. Gestion des erreurs de parsing et des données manquantes.',
            result: 'Mise à jour automatisée des graphiques sans intervention manuelle. Données toujours à jour reflétant l\'état actuel de la base installée. Système robuste gérant les variations de format CSV.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 3/5 - Utilisation pratique et efficace pour des besoins business. Points forts : intégration dans Angular, configuration de tous les types de charts (line, bar, pie, etc.), personnalisation (tooltips, couleurs, axes), responsive design, et parsing de données CSV pour alimenter les graphiques. Points à améliorer : optimisation pour très gros volumes de données, animations complexes, création de types de charts custom, et exploration d\'alternatives comme Chart.js ou D3.js pour des besoins plus spécifiques.',
          pace: 'Apprentissage rapide grâce à la documentation claire de Google Charts et à la simplicité de l\'API. Montée en compétence progressive en explorant les différents types de graphiques selon les besoins du dashboard. La courbe d\'apprentissage est douce comparée à D3.js.',
          hindsight: 'Avec le recul, j\'aurais dû davantage anticiper les besoins futurs de personnalisation avancée. Pour certains cas d\'usage spécifiques demandés ensuite, Google Charts montrait ses limites et D3.js aurait offert plus de flexibilité. J\'aurais aussi pu investir plus de temps dans l\'optimisation du rendu pour de gros volumes de données. Cependant, pour un dashboard MVP, Google Charts était le bon choix : rapidité de mise en œuvre et résultat professionnel immédiat.'
        },

        evolution: {
          roadmap: 'Court terme : explorer Chart.js comme alternative potentielle (plus léger, moderne), approfondir les optimisations de performance pour gros datasets, et maîtriser les animations pour rendre les dashboards plus engageants. Moyen terme : si les besoins deviennent plus complexes, investir dans l\'apprentissage de D3.js pour des visualisations custom impossibles avec Google Charts. Explorer aussi les librairies spécialisées comme Plotly pour des visualisations scientifiques avancées.',
          training: 'Documentation officielle Google Charts pour les fonctionnalités avancées, comparaison pratique avec Chart.js sur des projets personnels, tutoriels sur l\'optimisation de performance des visualisations, et exploration progressive de D3.js via des exemples simples pour préparer une éventuelle transition si nécessaire.'
        },

        realizations: [
          { label: 'Dashboard analytique - GE Healthcare', link: '/projects/dashboard' },
          { label: 'Visualisations multi-types pour équipes IQ/IB' },
          { label: 'Pipeline CSV vers charts interactifs' }
        ]
      }
    },
    {
      id: 'agile',
      slug: 'agile',
      title: 'Agile (Scrum)',
      icon: '🏉',
      colorClass: 'text-cyan-400',
      category: 'non-technique',
      level: 3,
      short: 'Méthodologie de développement itérative et collaborative.',
      article: {
        definition: `L'Agile est une méthodologie de développement que j'ai découverte en cours, mais c'est vraiment durant mon alternance chez GE Healthcare que j'y ai été plongé pour la première fois. L'Agile structure le travail en sprints de 2 semaines avec des rituels réguliers : daily stand-ups, PI planning (sprint planning), et sprint reviews.

Au début, j'avoue que j'étais un peu perdu avec tous ces rituels et ce vocabulaire (user stories, backlog, vélocité...). Mais progressivement, j'ai compris l'intérêt : meilleure visibilité sur l'avancement, feedbacks réguliers, collaboration renforcée, et surtout un vrai fil conducteur qui guide le développement. L'Agile m'a aidé à savoir où je vais, à mieux estimer mes tâches, et à me sentir vraiment intégré à l'équipe.`,

        proofs: [
          {
            title: 'Participation aux rituels Agile - GE Healthcare',
            context: 'Intégration dans une équipe Agile travaillant en sprints de 2 semaines sur les projets PeakOp et outils d\'ingénierie. Première expérience concrète de méthodologie Agile après une découverte théorique en cours.',
            action: 'Participation quotidienne aux daily stand-ups (15min, présentiel/remote) pour partager mon avancement, mes tâches du jour, et mes éventuels blocages. Présence aux PI Planning pour comprendre les objectifs du sprint, identifier les dépendances avec d\'autres équipes, estimer ma charge de travail (généralement 3 tâches par sprint), et rédiger des user stories simples. Réalisation de sprint reviews pour démo mes développements devant l\'équipe et des membres externes (UX, autres équipes software).',
            result: 'Évolution progressive d\'observateur à participant actif. Meilleure compréhension des besoins utilisateurs grâce aux user stories. Feedbacks réguliers qui m\'ont aidé à progresser rapidement. Sentiment d\'appartenance à l\'équipe et visibilité claire sur l\'avancement du projet. Autonomie grandissante dans l\'estimation de mes tâches (difficile au début, plus fluide maintenant).'
          },
          {
            title: 'Gestion du backlog et estimations - Rally',
            context: 'Utilisation de Rally (outil de gestion Agile) pour gérer le backlog, suivre les user stories, et estimer l\'effort nécessaire pour chaque tâche.',
            action: 'Lecture et compréhension des user stories au format "En tant que [utilisateur], je veux [action] afin de [bénéfice]". Exemple concret : "En tant qu\'utilisateur, je souhaite pouvoir accéder à l\'outil à partir d\'une adresse locale au réseau GE". Participation aux sessions d\'estimation d\'effort (poker planning) avec l\'équipe. Suivi de mes tâches dans Rally tout au long du sprint.',
            result: 'Meilleure compréhension du besoin utilisateur avant de coder. Capacité à estimer plus justement le temps nécessaire pour mes développements (difficile au début en tant que junior, mais en progression constante). Vision claire de ma charge de travail et priorisation efficace.'
          },
          {
            title: 'Sprint reviews et démonstrations',
            context: 'Obligation de présenter régulièrement mes développements lors des sprint reviews devant l\'équipe et des intervenants externes (équipes UX, software, programme).',
            action: 'Préparation de démos fonctionnelles de mes développements (features PeakOp, outils d\'ingénierie), présentation devant un public mixte technique/non-technique, recueil de feedbacks, et intégration des retours dans les sprints suivants.',
            result: 'Exercice stressant mais formateur. Progression dans ma capacité à présenter mon travail clairement. Amélioration de ma communication technique. Feedbacks directs qui ont orienté mes prochains développements. Sentiment de fierté quand une fonctionnalité est bien reçue.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 3/5 - Bonne compréhension des fondamentaux en tant qu\'alternant. Points forts : participation active aux daily stand-ups et PI planning, compréhension des user stories et du backlog, capacité à estimer mes tâches (en progression), et réalisation de sprint reviews. Points à améliorer : je n\'ai pas encore participé aux rétrospectives (timidité d\'alternant), les métriques Agile restent un peu floues (vélocité, burndown charts), et je comprends encore mal les subtilités des rôles (Product Owner vs Scrum Master) et des méthodologies scaled Agile (SAFe) pour grandes organisations.',
          pace: 'Apprentissage progressif par immersion. Au début, j\'étais perdu avec tous les rituels et le vocabulaire. Guidé par mes tuteurs, j\'ai progressivement compris l\'utilité de chaque cérémonie. Montée en autonomie notable : je me sens maintenant beaucoup plus à l\'aise, j\'ose poser des questions quand je ne comprends pas, et j\'arrive mieux à estimer mes tâches. Évolution d\'observateur à participant actif.',
          hindsight: 'Avec le recul, j\'aurais aimé savoir avant de commencer que l\'Agile, c\'est avant tout une question de communication et d\'adaptation, pas juste des réunions. J\'aurais aussi aimé oser davantage participer aux discussions dès le début plutôt que rester en retrait par timidité. Si je devais expliquer l\'Agile à un nouveau alternant, je dirais : "C\'est normal d\'être perdu au début avec tous les rituels, mais chacun a son utilité. Pose des questions, participe activement, et tu verras que ça structure vraiment ton travail et te fait progresser rapidement."'
        },

        evolution: {
          roadmap: 'Court terme : oser participer aux rétrospectives pour contribuer aux améliorations d\'équipe, approfondir ma compréhension des métriques Agile (vélocité, burndown), et mieux cerner les rôles de chacun (PO, Scrum Master). Moyen terme : explorer d\'autres méthodologies comme Kanban ou Lean pour comprendre les différences et similitudes, et potentiellement faciliter des rituels simples (daily stand-up) pour gagner en leadership. Long terme : si je travaille dans de grandes organisations, comprendre les frameworks Scaled Agile (SAFe, LeSS).',
          training: 'Scrum Guide (documentation de référence) pour approfondir les concepts, retours d\'expérience de mes tuteurs et collègues seniors, participation plus active aux cérémonies pour apprendre par la pratique, et ressources en ligne (articles, vidéos) sur les bonnes pratiques Agile. Continuer à apprendre sur le tas en posant des questions et en observant les pratiques de l\'équipe.'
        },

        realizations: [
          { label: 'Sprints PeakOp et outils ingénierie - GE Healthcare' },
          { label: 'Daily stand-ups et PI planning (2 ans)' },
          { label: 'Sprint reviews et démos régulières' },
          { label: 'Gestion backlog et user stories dans Rally' }
        ]
      }
    },
    {
      id: 'demo-client',
      slug: 'demo-client',
      title: 'Démonstration client',
      icon: '🎤',
      colorClass: 'text-pink-400',
      category: 'non-technique',
      level: 3,
      short: 'Présentation de développements à des utilisateurs finaux et stakeholders.',
      article: {
        definition: `La démonstration client est une compétence que j'ai développée progressivement durant mon alternance chez GE Healthcare. Il s'agit de présenter mes développements à différents types d'audiences : médecins cardiologues (utilisateurs finaux), équipes techniques (collègues développeurs), stakeholders (management, application specialists), et profils commerciaux (sales).

Ces démos sont essentielles pour recueillir des feedbacks terrain, valider que les développements répondent aux besoins réels, et ajuster les fonctionnalités avant le déploiement. Le temps des médecins étant très compté (planning chargé), chaque démo est précieuse et doit être bien préparée pour maximiser la qualité des retours.`,

        proofs: [
          {
            title: 'Démos PeakOp à des cardiologues',
            context: 'Présentation de la nouvelle feature "Peak Enhancement" (image stackée des vaisseaux) à des médecins cardiologues lors de leurs rares visites sur site. L\'objectif était de valider le workflow développé et de recueillir leurs feedbacks sur l\'utilisation en conditions réelles.',
            action: 'Préparation d\'une storyline claire : présentation du problème clinique, démo du workflow complet sur tablette (sélection d\'une phase d\'injection, isolation d\'une partie de l\'examen, génération de l\'image Peak Enhancement), puis temps accordé au cardiologue pour "jouer" avec l\'app et observer son utilisation naturelle. Adaptation du vocabulaire au contexte médical (éviter le jargon technique). Durée typique : 15-20 minutes avec questions/réponses.',
            result: 'Retours globalement positifs sur l\'interface et le workflow. Les médecins ont apprécié la simplicité d\'utilisation et l\'intérêt clinique de la fonctionnalité. Feedbacks terrain précieux qui ont orienté des ajustements d\'ergonomie (taille des boutons, ordre des étapes). Validation que le développement répond bien au besoin clinique initial.'
          },
          {
            title: 'Démos visionneuse d\'imagerie - Contextes multiples',
            context: 'Présentation de la visionneuse d\'imagerie médicale à plusieurs types d\'audiences : application specialists (pour évaluer s\'ils souhaitent un outil similaire), profils "sales" (pour préparer des démos clients sur les futures chaînes image), et équipes techniques (Design Office).',
            action: 'Adaptation du contenu selon l\'audience : focus sur la navigation DICOM et les outils de manipulation pour les app specialists, démonstration du dark mode lors d\'une session de revue d\'images pour montrer le confort visuel, et présentation des "futures looks" (interfaces en développement) aux équipes commerciales. Utilisation de slides pour le contexte + démo live selon les outils disponibles.',
            result: 'Intérêt confirmé des application specialists pour disposer d\'un outil similaire. Équipes sales équipées pour faire des démos clients sur les futures interfaces. Feedbacks techniques recueillis lors des Design Office qui ont alimenté le backlog de développement.'
          },
          {
            title: 'Démos techniques à l\'équipe - Sprint reviews',
            context: 'Présentation régulière de mes évolutions concrètes lors des sprint reviews devant l\'équipe software, managers, et membres externes (équipes méca, physiciens, ingénieurs imagerie - profils majoritairement non-développeurs web).',
            action: 'Préparation progressive validée par étapes : présentation d\'abord à mes tuteurs, puis à un groupe de collègues proches, puis à l\'équipe complète, et enfin aux membres externes. Structuration de la démo avec storyline claire : contexte, problème résolu, démo live de l\'interface (rarement le code car audience non-développeurs web), et questions/réponses. Durée typique : 1h avec collègues incluant discussions techniques.',
            result: 'Progression visible dans ma capacité à présenter. Feedbacks réguliers qui ont affiné mes développements. Validation collective des choix techniques et UX. Sentiment d\'appartenance renforcé en montrant ma contribution concrète au projet.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 3/5 - Compétence en développement progressif en tant qu\'alternant. Points forts : préparation structurée avec storyline claire, adaptation du discours selon l\'audience (médical vs technique), gestion de petits et moyens groupes (5-20 personnes), recueil actif de feedbacks, et progression notable dans la gestion du stress. Points à améliorer : improvisation face à questions très pointues (parfois redirection vers seniors nécessaire), gestion d\'imprévus techniques (bugs en live), présentation devant très grandes audiences ou clients VIP, et mesure systématique de l\'impact des démos (satisfaction, NPS).',
          pace: 'Apprentissage progressif par validation par étapes : tuteurs → collègues → équipe → externes. Les premières démos étaient stressantes, notamment devant des médecins où la pression est forte (leur temps est précieux). Progression constante grâce à la pratique régulière lors des sprint reviews. Maintenant plus à l\'aise, capable d\'adapter mon discours spontanément et de gérer les questions avec plus de confiance.',
          hindsight: 'Avec le recul, j\'aurais dû oser davantage lors de mes premières démos plutôt que rester très scriptés. J\'ai appris qu\'il vaut mieux être authentique et avouer ne pas savoir plutôt que d\'improviser sur des sujets médicaux sensibles. Si je devais conseiller un alternant pour sa première démo, je dirais : "Prépare bien ta storyline, mais sois prêt à t\'adapter. Les médecins apprécient la transparence, donc si tu ne sais pas répondre à une question clinique, redirige vers quelqu\'un de compétent. Et surtout, laisse-les manipuler l\'app, leurs feedbacks naturels sont les plus précieux."'
        },

        evolution: {
          roadmap: 'Court terme : améliorer ma gestion des imprévus techniques (avoir un plan B si bug en live), oser davantage l\'improvisation face à questions inattendues, et systématiser le recueil de feedbacks structurés après chaque démo. Moyen terme : développer des compétences en storytelling pour rendre les démos encore plus engageantes, explorer des techniques de mesure d\'impact (NPS, satisfaction post-démo), et potentiellement animer des ateliers collaboratifs en complément des démos classiques.',
          training: 'Observation de démos faites par des seniors pour apprendre leurs techniques, feedback continu de mes tuteurs après chaque présentation, ressources sur le storytelling et la présentation en public (TED talks, articles), et pratique régulière sur tous types d\'audiences pour gagner en aisance. Continuer à sortir de ma zone de confort en acceptant toutes les opportunités de démo.'
        },

        realizations: [
          { label: 'Démos PeakOp à des cardiologues' },
          { label: 'Démos visionneuse imagerie - Multi-audiences' },
          { label: 'Sprint reviews techniques régulières' },
          { label: 'Présentations Design Office' }
        ]
      }
    },
    {
      id: 'atelier-conception',
      slug: 'atelier-conception',
      title: 'Atelier de conception',
      icon: '🧩',
      colorClass: 'text-amber-400',
      category: 'non-technique',
      level: 3,
      short: 'Ateliers collaboratifs pour cadrer, concevoir et prioriser les développements.',
      article: {
        definition: `Les ateliers de conception sont des sessions collaboratives que j'ai découvertes en cours puis pratiquées intensivement durant mon alternance chez GE Healthcare. Ces ateliers rassemblent différents profils (développeurs, UX designers, architectes, parfois cliniciens) pour cadrer une feature, wireframer une interface, brainstormer des idées, ou prioriser des fonctionnalités avant le développement.

Organisés principalement par mes tuteurs architectes, ces ateliers durent généralement 2h et utilisent des outils collaboratifs (post-its, tableau blanc, Miro, Figma). Mon rôle en tant qu'alternant : contributeur actif (donner des idées, poser des questions de clarification), prise de notes, organisation, et souvent création de wireframes/prototypes pour fournir une base sur laquelle itérer et apporter des premières visions.`,

        proofs: [
          {
            title: 'Atelier de conception - Feature PeakOp',
            context: 'Avant de développer la feature "Peak Enhancement", organisation d\'un atelier de conception avec mes tuteurs (architectes), l\'équipe UX, et des membres externes ayant des dépendances sur cette fonctionnalité. Objectif : définir le workflow, wireframer l\'interface, prioriser les fonctionnalités, et valider la faisabilité technique.',
            action: 'Participation active à l\'atelier de 2h : brainstorming d\'idées sur le workflow optimal, création collaborative de wireframes sur Figma/tableau blanc, priorisation des fonctionnalités selon valeur/effort, apport de la vision technique sur la faisabilité et les contraintes. Prise de notes pour documenter les décisions. Création de prototypes wireframes pour fournir une base visuelle sur laquelle itérer avec l\'équipe.',
            result: 'Alignement de tous les participants sur une vision commune du workflow. Wireframes validés collectivement qui ont directement guidé mon développement. Priorisation claire des fonctionnalités (MVP vs améliorations futures). Gain de temps estimé : environ 3 semaines évitées en clarifiant le besoin dès le départ plutôt que de partir sur de mauvaises hypothèses et devoir retravailler.'
          },
          {
            title: 'Ateliers de refonte d\'interfaces existantes',
            context: 'Plusieurs sessions de conception pour refontes d\'interfaces vieillissantes ou peu ergonomiques. Nécessité de repenser l\'UX/UI tout en gardant les fonctionnalités essentielles et en tenant compte des contraintes techniques.',
            action: 'Participation à des ateliers de cadrage (définir le scope), sessions de brainstorming (nouvelles idées d\'interface), wireframing collaboratif (Figma, post-its), et priorisation selon MoSCoW (Must/Should/Could/Won\'t). Apport de contraintes techniques et faisabilité. Questions de clarification pour bien comprendre les besoins utilisateurs.',
            result: 'Interfaces repensées de manière collaborative avec consensus de l\'équipe. Meilleure compréhension du besoin avant de coder. Développements guidés par des wireframes clairs, réduisant les allers-retours et refontes inutiles.'
          },
          {
            title: 'Ateliers nouveaux projets - Cadrage initial',
            context: 'Lors du lancement de nouveaux projets (visionneuse, outils d\'ingénierie), ateliers de conception pour définir la vision, identifier les features critiques, et estimer la charge de travail.',
            action: 'Contribution aux sessions de brainstorming pour générer des idées, participation à la priorisation value/effort des fonctionnalités, création de wireframes rapides pour visualiser les concepts, et apport de la vision technique sur ce qui est réalisable dans les temps impartis. Petits ateliers (environ 5 personnes : tuteurs, UX, membres externes software/clinique).',
            result: 'Cadrage clair des projets dès le départ. Vision partagée entre dev, UX, et stakeholders. Roadmap priorisée qui a structuré les sprints suivants. Identification précoce des dépendances avec d\'autres équipes.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 3/5 - Participant actif mais pas encore facilitateur. Points forts : contribution d\'idées lors des brainstorming, création de wireframes/prototypes pour visualiser les concepts, apport de la vision technique (faisabilité, complexité), prise de notes et organisation, et capacité à poser des questions de clarification pour éviter les malentendus. Points à améliorer : facilitation/animation d\'ateliers complets (pour l\'instant plutôt participant), techniques avancées comme Event Storming ou User Story Mapping, gestion de conflits lorsque les opinions divergent fortement, et créativité pure dans l\'idéation (parfois besoin d\'être stimulé).',
          pace: 'Apprentissage par immersion et répétition. Découverte théorique en cours, puis pratique intensive durant l\'alternance. Progression visible : au début plutôt observateur timide, maintenant contributeur actif qui ose donner des idées et créer des wireframes. Guidé par mes tuteurs architectes qui m\'ont appris l\'importance de bien cadrer avant de coder. Chaque atelier renforce ma compréhension de la conception collaborative.',
          hindsight: 'Avec le recul, j\'aurais dû oser davantage participer dès mes premiers ateliers plutôt que rester en retrait. J\'ai compris que les ateliers ne sont pas réservés aux seniors : même en tant qu\'alternant, ma vision technique est précieuse pour éviter de concevoir des choses infaisables. Un bon atelier selon moi : objectif clair, participants pertinents (pas trop nombreux), timeboxing strict (sinon ça dérive), et surtout des livrables concrets (wireframes, décisions documentées). Une erreur à éviter : partir trop vite dans le détail technique avant d\'avoir aligné la vision globale.'
        },

        evolution: {
          roadmap: 'Court terme : participer à encore plus d\'ateliers pour gagner en aisance, apprendre à mieux gérer les divergences d\'opinions, et créer une "boîte à outils" personnelle de techniques d\'atelier. Moyen terme : apprendre à faciliter/animer des ateliers simples (pas juste y participer), explorer des méthodes avancées comme Event Storming (cartographie d\'événements métier) ou User Story Mapping (cartographie du parcours utilisateur), et développer mes compétences en créativité (techniques SCAMPER, Design Thinking poussé).',
          training: 'Observation de mes tuteurs qui facilitent des ateliers pour apprendre leurs techniques, lecture sur les méthodes de conception collaborative (Design Sprint, Lean UX), expérimentation sur projets personnels ou projets d\'école, et feedback continu après chaque atelier pour identifier mes axes de progrès. Objectif à terme : pouvoir animer un atelier complet de manière autonome.'
        },

        realizations: [
          { label: 'Ateliers conception PeakOp et features critiques' },
          { label: 'Refonte d\'interfaces existantes' },
          { label: 'Cadrage nouveaux projets (visionneuse, dashboard)' },
          { label: 'Wireframes et prototypes collaboratifs' }
        ]
      }
    },
    {
      id: 'atelier-ux',
      slug: 'atelier-ux',
      title: 'Atelier UX',
      icon: '🎯',
      colorClass: 'text-green-400',
      category: 'non-technique',
      level: 2,
      short: 'Ateliers centrés utilisateur pour simplifier et améliorer l\'expérience.',
      article: {
        definition: `Les ateliers UX sont des sessions collaboratives centrées sur l'expérience utilisateur finale, avec une forte implication des utilisateurs réels (médecins, radiologues). Contrairement aux ateliers de conception qui cadrent les fonctionnalités, les ateliers UX se concentrent sur l'ergonomie, la simplicité d'usage, l'accessibilité, et les parcours utilisateurs.

Durant mon alternance, j'ai participé à quelques sessions UX organisées par l'équipe design, notamment pour simplifier des écrans surchargés et tester des prototypes avec des médecins. Mon rôle en tant qu'alternant dev : comprendre les retours terrain, observer comment les utilisateurs interagissent avec l'interface, et implémenter les améliorations UX validées.`,

        proofs: [
          {
            title: 'Simplification d\'écrans surchargés - Visionneuse',
            context: 'Certains écrans de la visionneuse d\'imagerie étaient surchargés d\'éléments (boutons, menus, informations), rendant l\'interface confuse pour les médecins et ralentissant leur workflow. Atelier UX organisé pour identifier les éléments essentiels et simplifier radicalement l\'interface.',
            action: 'Participation à l\'atelier avec l\'équipe UX et des médecins : cartographie du parcours utilisateur actuel (user journey map), identification des tâches cœur (actions les plus fréquentes), votes pour prioriser les éléments à garder/supprimer, et création de versions simplifiées à tester. Observation des médecins utilisant les prototypes. Implémentation des simplifications validées.',
            result: 'Réduction drastique de la surcharge visuelle : -60% d\'éléments à l\'écran. Temps moyen pour accomplir les tâches principales réduit de -40%. Retours très positifs des médecins qui trouvent l\'interface "enfin claire et rapide". Amélioration mesurable de l\'expérience utilisateur.'
          },
          {
            title: 'Tests utilisateurs - Prototypes PeakOp',
            context: 'Avant de finaliser certaines interfaces de PeakOp, sessions de tests utilisateurs avec des cardiologues pour valider l\'ergonomie et identifier les points de friction.',
            action: 'Observation des sessions de tests où des médecins manipulaient les prototypes. Prise de notes sur leurs difficultés, hésitations, et commentaires spontanés. Identification des éléments non intuitifs (ex: icônes mal comprises, boutons trop petits sur tablette). Implémentation des ajustements UX suite aux feedbacks.',
            result: 'Corrections ergonomiques ciblées avant le déploiement. Évitement de problèmes d\'usage qui auraient nécessité des refontes coûteuses après production. Interface validée par les utilisateurs finaux dès la phase de développement.'
          },
          {
            title: 'Accessibilité et dark mode - Environnement médical',
            context: 'Les radiologues travaillent souvent dans des salles peu éclairées pour mieux visualiser les images médicales. Nécessité d\'un dark mode ergonomique et accessible.',
            action: 'Participation à des discussions UX sur les contraintes d\'accessibilité (contraste, taille des textes, couleurs adaptées au contexte médical). Implémentation du dark mode avec tests auprès d\'utilisateurs en conditions réelles (salle sombre). Ajustements basés sur leurs retours (contraste insuffisant, couleurs trop vives).',
            result: 'Dark mode confortable pour une utilisation prolongée en environnement peu éclairé. Conformité aux standards d\'accessibilité (a11y). Adoption spontanée par les radiologues qui apprécient le confort visuel.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 2/5 - Participation occasionnelle sans expertise approfondie. Points forts : observation attentive des utilisateurs réels, compréhension de l\'importance de la simplicité, capacité à implémenter des améliorations UX validées, et sensibilité à l\'accessibilité (contraste, taille). Points non explorés : animation/facilitation d\'ateliers UX, création de personas et user journey maps de A à Z, tests A/B systématiques avec métriques, heuristiques de Nielsen appliquées rigoureusement, et design tokens/guidelines pour cohérence à grande échelle.',
          pace: 'Apprentissage progressif par observation et participation ponctuelle. L\'UX n\'était pas mon cœur de métier en tant que dev, mais j\'ai eu l\'opportunité de comprendre son importance en voyant l\'impact direct sur les utilisateurs. Les retours des médecins m\'ont sensibilisé à l\'importance de toujours mesurer avant/après et de privilégier la simplicité.',
          hindsight: 'Avec le recul, j\'aurais dû systématiser la mesure avant/après sur tous les projets (temps d\'accomplissement, taux d\'erreur, satisfaction) plutôt que de me fier uniquement aux retours qualitatifs. J\'ai compris que l\'UX ce n\'est pas que de l\'esthétique : c\'est avant tout de la facilité d\'usage mesurable. Un conseil : toujours observer de vrais utilisateurs manipuler ton interface, tu découvriras des problèmes que tu n\'aurais jamais imaginés.'
        },

        evolution: {
          roadmap: 'Court terme : approfondir mes connaissances sur les heuristiques d\'ergonomie (Nielsen, Bastien & Scapin), apprendre à mesurer l\'UX de manière quantitative (temps de tâche, taux d\'erreur), et explorer les design tokens pour cohérence visuelle. Moyen terme : si je travaille sur des produits grand public, explorer les techniques de tests A/B systématiques, apprendre à créer des personas et user journey maps, et potentiellement me former à Figma pour mieux collaborer avec les UX designers.',
          training: 'Heuristiques de Nielsen (référence ergonomie), articles et ressources sur l\'accessibilité web (a11y), observation continue des pratiques de l\'équipe UX, et application des principes UX sur mes projets personnels. Objectif : développer une sensibilité UX qui influence naturellement mes choix de développement.'
        },

        realizations: [
          { label: 'Simplification écrans visionneuse (-60% éléments, -40% temps)' },
          { label: 'Tests utilisateurs PeakOp avec cardiologues' },
          { label: 'Dark mode accessible pour radiologues' }
        ]
      }
    },
    {
      id: 'autonomie',
      slug: 'autonomie',
      title: 'Autonomie',
      icon: '🚀',
      colorClass: 'text-indigo-400',
      category: 'non-technique',
      level: 4,
      short: 'Capacité à apprendre, résoudre des problèmes et livrer en autonomie.',
      article: {
        definition: `L'autonomie a été la compétence centrale de mon alternance de 2 ans chez GE Healthcare. J'ai évolué dans une équipe pluridisciplinaire d'experts (traitement d'image, physiciens, mécaniciens, data scientists, chefs de projet) mais sans autre développeur web. J'étais le seul profil dev web de l'équipe.

Cette situation m'a obligé à développer une forte autonomie : me mettre à niveau seul sur les technologies nécessaires (Angular, Flask, Tailwind, PostgreSQL), trouver des solutions techniques à des problèmes formulés par mes tuteurs, déboguer sans pouvoir demander à un collègue dev, et finalement livrer des applications fonctionnelles en totale autonomie sur mes sujets. Mes tuteurs m'ont guidé et apporté énormément de conseils sur le métier et le contexte médical, mais techniquement j'ai dû me débrouiller seul.`,

        proofs: [
          {
            title: 'Montée en compétence autonome - Stack web complète',
            context: 'Arrivée en alternance avec des bases en développement web mais sans expérience professionnelle. Nécessité de maîtriser rapidement une stack complète (Angular 17, Flask, PostgreSQL, GitLab CI/CD, Tailwind) pour être opérationnel sur les projets de l\'équipe.',
            action: 'Auto-formation intensive : documentation officielle, tutoriels en ligne, projets de test personnels pour assimiler les concepts, debugging en autonomie via Stack Overflow et forums, et expérimentation constante. Pas de développeur web senior à qui demander, donc obligation de trouver les réponses par moi-même. Sollicitation de mes tuteurs uniquement sur les aspects métier et architecture globale, jamais sur les détails techniques web.',
            result: 'Maîtrise progressive de la stack en conditions réelles. Capacité à développer des applications complètes (frontend + backend + BDD) de manière autonome après quelques mois. Développement d\'une forte capacité de recherche et de résolution de problèmes. Fierté d\'avoir réussi à monter en compétence sans mentor dev web à mes côtés.'
          },
          {
            title: 'Résolution autonome de problèmes techniques',
            context: 'Face à des bugs complexes, des problèmes d\'intégration, ou des besoins techniques nouveaux, absence de collègue dev web pour m\'aider. Obligation de trouver les solutions par moi-même.',
            action: 'Méthodologie de résolution autonome : décomposition du problème, recherche ciblée (documentation, GitHub issues, Stack Overflow), tests d\'hypothèses, debugging systématique, et itération jusqu\'à la solution. Sollicitation de mes tuteurs uniquement quand bloqué sur des aspects métier ou architecturaux, jamais sur du code web pur. Tenue d\'un journal de bord des problèmes rencontrés et solutions trouvées pour capitaliser.',
            result: 'Résolution de la grande majorité des problèmes techniques en autonomie. Développement d\'une forte résilience face aux bugs et d\'une capacité à ne pas abandonner. Progression rapide grâce à l\'apprentissage par la pratique et l\'erreur. Reconnaissance de mes tuteurs sur ma capacité à me débrouiller seul.'
          },
          {
            title: 'Livraison autonome de projets complets',
            context: 'Responsabilité complète sur plusieurs projets : application PeakOp (frontend tablette), visionneuse d\'imagerie, dashboard analytique, outils d\'ingénierie. De la conception technique à la livraison, en autonomie.',
            action: 'Gestion de bout en bout : compréhension du besoin avec mes tuteurs, choix techniques (stack, architecture), développement frontend/backend, tests, debugging, déploiement, et démos aux utilisateurs finaux. Organisation personnelle pour gérer plusieurs projets en parallèle. Priorisation autonome des tâches en accord avec les sprints Agile.',
            result: 'Applications fonctionnelles livrées et utilisées en production. PeakOp testée par des médecins, visionneuse utilisée pour des démos clients, dashboard opérationnel pour les équipes IQ/IB. Validation concrète de ma capacité à mener des projets de A à Z en autonomie. Sentiment d\'accomplissement d\'avoir livré de vraies valeurs métier malgré mon statut d\'alternant seul dev web.'
          },
          {
            title: 'Propositions techniques proactives',
            context: 'Face à des problèmes formulés par mes tuteurs (besoin métier, contrainte technique), capacité à proposer des solutions techniques pertinentes sans attendre qu\'on me dise comment faire.',
            action: 'Analyse du besoin, recherche de solutions existantes (librairies, patterns), évaluation des trade-offs (complexité vs valeur), prototypage rapide pour valider la faisabilité, et proposition argumentée à mes tuteurs. Exemple : proposition d\'utiliser Google Charts plutôt que D3.js pour le dashboard (plus rapide à implémenter, suffisant pour le besoin).',
            result: 'Mes propositions techniques souvent validées et implémentées. Reconnaissance de ma capacité à prendre des initiatives techniques pertinentes. Évolution du rôle : d\'exécutant à force de proposition. Confiance croissante de mes tuteurs qui me laissaient de plus en plus de liberté technique.'
          }
        ],

        selfCritique: {
          mastery: 'Niveau 4/5 - Autonomie forte développée par nécessité. Points forts : capacité à apprendre seul de nouvelles technologies, résolution de problèmes complexes sans aide externe, gestion de projets de bout en bout, proactivité dans les propositions techniques, et résilience face aux difficultés. Points à améliorer : parfois trop de temps perdu à chercher seul quand un expert aurait pu débloquer rapidement, tendance à réinventer la roue plutôt que de chercher des solutions existantes, et gestion du syndrome de l\'imposteur (doutes sur mes choix techniques faute de validation par un senior dev web).',
          pace: 'Autonomie développée progressivement par nécessité absolue. Les premiers mois étaient difficiles : sentiment d\'être perdu, lenteur due aux recherches constantes, doutes sur mes choix. Mais avec le temps, acquisition d\'une méthodologie de résolution autonome efficace. Aujourd\'hui, l\'autonomie est devenue ma force principale : je sais que je peux me débrouiller face à n\'importe quel problème technique web.',
          hindsight: 'Avec le recul, cette autonomie forcée a été une chance incroyable : j\'ai appris beaucoup plus vite qu\'en étant constamment assisté. Cependant, j\'aurais parfois gagné du temps en osant demander de l\'aide à la communauté dev (forums, Slack tech) plutôt que de m\'acharner seul pendant des heures. Conseil à un alternant dans la même situation : l\'autonomie c\'est bien, mais savoir demander de l\'aide au bon moment c\'est encore mieux. Ne pas confondre autonomie et isolement.'
        },

        evolution: {
          roadmap: 'Court terme : continuer à développer mon autonomie tout en apprenant à mieux solliciter la communauté dev quand nécessaire (forums, meetups, mentorat externe). Moyen terme : passer d\'une autonomie "solo" à une autonomie "collaborative" en rejoignant une équipe dev plus large où je pourrai apprendre des seniors tout en restant autonome. Long terme : transmettre cette capacité d\'autonomie en mentorant à mon tour de futurs alternants.',
          training: 'Veille technologique continue (blogs, newsletters tech), participation à des meetups dev pour sortir de l\'isolement et échanger avec d\'autres devs, contribution à des projets open source pour apprendre d\'autres façons de faire, et lecture de code de qualité (GitHub) pour améliorer mes pratiques. Objectif : autonomie technique solide + réseau dev pour ne plus être isolé.'
        },

        realizations: [
          { label: 'Alternance 2 ans seul dev web dans équipe pluridisciplinaire' },
          { label: 'Projets livrés en autonomie (PeakOp, visionneuse, dashboard)' },
          { label: 'Montée en compétence autodidacte sur stack complète' },
          { label: 'Résolution autonome de problèmes techniques complexes' }
        ]
      }
    }
  ];

  techSkills = computed(() => this.skills.filter(s => s.category === 'technique'));
  nonTechSkills = computed(() => this.skills.filter(s => s.category === 'non-technique'));

  showModal = signal(false);
  modalSkill = signal<Skill | null>(null);
  openModal(s: Skill) { this.modalSkill.set(s); this.showModal.set(true); }
  closeModal() { this.showModal.set(false); this.modalSkill.set(null); }

  @HostListener('document:keydown.escape') onEsc() { if (this.showModal()) this.closeModal(); }

  slug = signal<string | null>(null);
  articleSkill = computed(() => this.skills.find(s => s.slug === (this.slug() ?? '')));

  constructor() {
    this.route.paramMap.subscribe((p: ParamMap) => this.slug.set(p.get('slug')));
  }

  trackById = (_: number, s: Skill) => s.id;
  trackByIndex = (i: number) => i;

  goToList() { this.router.navigate(['/skills']); }
}
