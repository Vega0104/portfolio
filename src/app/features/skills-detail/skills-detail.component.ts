import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

interface SkillAnecdote {
  title: string;
  description: string;
  result: string;
  addedValue: string;
  projectLink?: string;
  projectName?: string;
}

interface SkillDetail {
  id: string;
  name: string;
  type: 'technical' | 'behavioral';
  icon: string;
  color: string;

  // Définition
  definition: string;
  professionalContext: string;
  currentRelevance: string;

  // Éléments de preuve
  anecdotes: SkillAnecdote[];

  // Autocritique
  masteryLevel: number; // 0-100
  importanceInProfile: string;
  acquisitionSpeed: string;
  selfReflection: string;
  adviceToOthers: string[];

  // Évolution
  futureGoals: string;
  currentTraining: string[];
  desiredLevel: string;

  // Réalisations liées
  relatedProjects: { name: string; link?: string }[];
}

@Component({
  selector: 'app-skill-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './skill-detail.component.html',
  styleUrl: './skill-detail.component.scss'
})
export class SkillDetailComponent implements OnInit {

  skillId: string = '';
  skill: SkillDetail | null = null;

  // Toutes les compétences
  allSkills: SkillDetail[] = [
    // ========== COMPÉTENCES TECHNIQUES ==========
    {
      id: 'angular',
      name: 'Angular & TypeScript',
      type: 'technical',
      icon: '🅰️',
      color: '#dd0031',

      definition: 'Angular est un framework JavaScript développé par Google pour construire des applications web modernes et performantes. TypeScript, son langage de prédilection, apporte typage statique et outils avancés pour du code maintenable.',

      professionalContext: 'Dans le secteur médical, Angular permet de développer des interfaces critiques nécessitant fiabilité, performance et maintenabilité. Chez GE Healthcare, cette stack est au cœur de toutes les applications tablettes utilisées par les techniciens et médecins en intervention.',

      currentRelevance: 'Angular reste en 2024-2025 l\'un des frameworks les plus utilisés en entreprise, particulièrement dans les secteurs exigeants comme la santé, la finance ou l\'industrie. Sa structure stricte et son écosystème complet en font un choix privilégié pour les applications complexes.',

      anecdotes: [
        {
          title: 'Migration d\'une application legacy vers Angular 17',
          description: 'Refonte complète d\'une application d\'imagerie médicale héritée, avec 15+ écrans et logique métier complexe. Migration progressive vers Angular avec architecture modulaire et composants réutilisables.',
          result: 'Réduction de 40% du temps de chargement, amélioration significative de l\'expérience utilisateur, et facilitation de la maintenance pour toute l\'équipe.',
          addedValue: 'Ma connaissance approfondie d\'Angular m\'a permis d\'établir une architecture scalable dès le départ, évitant les pièges courants et garantissant la pérennité du projet.',
          projectLink: '/projects#medical-app',
          projectName: 'Application Médicale GE'
        },
        {
          title: 'Développement d\'un système de composants partagés',
          description: 'Création d\'une bibliothèque de composants Angular réutilisables pour harmoniser l\'UX entre toutes les applications de l\'équipe IQ. Implémentation de patterns avancés (lazy loading, change detection strategy, standalone components).',
          result: 'Accélération du développement de 30%, cohérence visuelle parfaite, et réduction des bugs d\'interface.',
          addedValue: 'Documentation exhaustive et sessions de formation pour l\'équipe, permettant une adoption rapide et efficace par tous les développeurs.'
        },
        {
          title: 'Optimisation des performances avec RxJS',
          description: 'Refactorisation du système de gestion d\'état d\'une application critique utilisant massivement RxJS. Mise en place de patterns avancés (shareReplay, debounceTime, switchMap) pour éviter les fuites mémoire.',
          result: 'Diminution de 60% de l\'utilisation mémoire et élimination totale des ralentissements lors d\'utilisations prolongées.',
          addedValue: 'Expertise en programmation réactive permettant d\'identifier et résoudre des problèmes de performance subtils mais critiques.'
        }
      ],

      masteryLevel: 90,
      importanceInProfile: 'Compétence centrale de mon profil. Angular est mon framework de prédilection et représente 70% de mon activité professionnelle actuelle. C\'est ma principale force technique.',

      acquisitionSpeed: 'Montée en compétences rapide : 6 mois pour atteindre l\'autonomie, 18 mois pour l\'expertise avancée. La courbe d\'apprentissage a été accélérée par la pratique quotidienne en environnement professionnel exigeant.',

      selfReflection: 'Angular exige rigueur et discipline, mais offre en retour stabilité et maintenabilité. La documentation officielle est excellente - l\'exploiter pleinement fait gagner un temps précieux.',

      adviceToOthers: [
        'Maîtriser TypeScript avant Angular - c\'est la fondation',
        'Comprendre RxJS en profondeur, ne pas le subir',
        'Pratiquer le TDD dès le début - Angular s\'y prête parfaitement',
        'Exploiter les Angular DevTools pour le debugging',
        'Rester à jour avec les nouvelles versions et features'
      ],

      futureGoals: 'Devenir référent Angular au sein de l\'entreprise, contribuer à l\'écosystème open-source Angular, et explorer les architectures micro-frontend avec Angular.',

      currentTraining: [
        'Formation avancée sur les patterns d\'architecture Angular',
        'Veille active sur les RFCs et futures features d\'Angular',
        'Étude approfondie des internals d\'Angular (Change Detection, DI)'
      ],

      desiredLevel: 'Expert reconnu capable de concevoir des architectures complexes, former des équipes, et contribuer à la communauté Angular.',

      relatedProjects: [
        { name: 'Application Tablette Médicale GE Healthcare', link: '/projects#ge-medical' },
        { name: 'Dashboard Qualité Image', link: '/projects#iq-dashboard' },
        { name: 'Bibliothèque de Composants Partagés' }
      ]
    },

    {
      id: 'scss-tailwind',
      name: 'SCSS & Tailwind CSS',
      type: 'technical',
      icon: '🎨',
      color: '#cc6699',

      definition: 'SCSS (Sassy CSS) est un préprocesseur CSS qui enrichit le langage avec variables, mixins et fonctions. Tailwind CSS est un framework utility-first permettant de construire rapidement des interfaces modernes sans quitter le HTML.',

      professionalContext: 'Dans le développement d\'applications médicales, le styling doit être à la fois professionnel, accessible et cohérent. SCSS permet de maintenir des design systems complexes, tandis que Tailwind accélère le prototypage et garantit la cohérence.',

      currentRelevance: 'En 2025, Tailwind domine le paysage du styling frontend pour sa productivité exceptionnelle. SCSS reste pertinent pour les projets legacy et les design systems complexes nécessitant logique avancée.',

      anecdotes: [
        {
          title: 'Création d\'un design system avec SCSS',
          description: 'Développement d\'un système de design complet pour les applications GE Healthcare : variables de couleurs, tokens de spacing, mixins réutilisables, et thèmes personnalisables (light/dark mode).',
          result: 'Cohérence parfaite entre 5 applications différentes, réduction drastique du code CSS dupliqué, et facilité de maintenance pour toute l\'équipe.',
          addedValue: 'Architecture SCSS modulaire et scalable, avec documentation claire permettant à n\'importe quel développeur de l\'équipe de contribuer facilement.'
        },
        {
          title: 'Refonte UI avec Tailwind CSS',
          description: 'Migration progressive d\'une application utilisant du CSS custom vers Tailwind, tout en conservant la compatibilité avec l\'ancien code. Mise en place de configurations personnalisées pour respecter la charte graphique GE.',
          result: 'Accélération du développement UI de 50%, réduction de la taille du CSS de 35%, et amélioration de la consistance visuelle.',
          addedValue: 'Expertise en configuration Tailwind permettant d\'adapter le framework aux besoins spécifiques de l\'entreprise sans perdre ses avantages.'
        }
      ],

      masteryLevel: 85,
      importanceInProfile: 'Compétence essentielle pour un développeur full-stack. Bien que moins "sexy" que les frameworks JS, le styling est ce que l\'utilisateur voit en premier. Ma maîtrise de ces outils me permet de livrer des interfaces professionnelles rapidement.',

      acquisitionSpeed: 'SCSS maîtrisé en 3 mois grâce à l\'expérience CSS préalable. Tailwind adopté en 2 semaines - sa philosophie utility-first est intuitive une fois comprise.',

      selfReflection: 'Le styling est souvent sous-estimé par les développeurs. Pourtant, une UI soignée et cohérente fait toute la différence dans la perception qualité d\'une application.',

      adviceToOthers: [
        'Apprendre les bases CSS avant SCSS - comprendre ce qu\'on abstrait',
        'Avec Tailwind, utiliser @apply avec modération pour éviter de recréer du CSS',
        'Toujours penser mobile-first',
        'Utiliser les design tokens pour la cohérence',
        'Documenter les patterns de style pour l\'équipe'
      ],

      futureGoals: 'Maîtriser les techniques avancées d\'animation CSS, approfondir l\'accessibilité dans le styling, et explorer les CSS-in-JS solutions modernes.',

      currentTraining: [
        'Étude des animations CSS avancées',
        'Formation WCAG pour l\'accessibilité visuelle',
        'Veille sur les nouvelles features CSS (container queries, :has(), etc.)'
      ],

      desiredLevel: 'Expert en styling moderne capable de créer des design systems scalables et des interfaces hautement accessibles.',

      relatedProjects: [
        { name: 'Portfolio Personnel', link: '/projects#portfolio' },
        { name: 'Design System GE Healthcare' },
        { name: 'Application Tablette Médicale', link: '/projects#ge-medical' }
      ]
    },

    {
      id: 'rest-api',
      name: 'API REST',
      type: 'technical',
      icon: '🔗',
      color: '#4ecdc4',

      definition: 'Une API REST (Representational State Transfer) est une architecture de communication entre systèmes utilisant le protocole HTTP. Elle permet à différentes applications d\'échanger des données de manière standardisée et scalable.',

      professionalContext: 'Dans les applications médicales, les API REST sont le pont entre le frontend et les systèmes backend complexes (bases de données, systèmes d\'imagerie médicale, etc.). Leur conception impacte directement les performances et la maintenabilité.',

      currentRelevance: 'En 2025, REST reste le standard de facto pour les communications client-serveur, malgré l\'émergence de GraphQL. Sa simplicité et sa maturité en font le choix par défaut pour la majorité des projets.',

      anecdotes: [
        {
          title: 'Conception d\'une API pour la gestion d\'interventions médicales',
          description: 'Design et implémentation d\'une API REST complète pour gérer le cycle de vie des interventions médicales : création, planification, exécution, reporting. Gestion des droits d\'accès, versionning, et documentation OpenAPI.',
          result: 'API robuste utilisée par 3 applications différentes, avec 99.9% d\'uptime et temps de réponse moyen < 100ms.',
          addedValue: 'Architecture RESTful respectant les bonnes pratiques (HATEOAS, négociation de contenu, codes HTTP appropriés) permettant une évolution facile de l\'API.'
        },
        {
          title: 'Optimisation des performances d\'API',
          description: 'Analyse et optimisation d\'une API REST existante souffrant de problèmes de performance. Mise en place de pagination, caching HTTP, compression, et requêtes optimisées.',
          result: 'Réduction de 70% du temps de réponse et diminution de 50% de la charge serveur.',
          addedValue: 'Expertise en debugging et profiling permettant d\'identifier les bottlenecks et d\'appliquer les optimisations appropriées.'
        }
      ],

      masteryLevel: 80,
      importanceInProfile: 'Compétence fondamentale pour tout développeur full-stack. La qualité de l\'API détermine la qualité de l\'application entière. Je considère cette compétence comme un pilier de mon expertise.',

      acquisitionSpeed: 'Compréhension des bases en 2 mois, maîtrise des bonnes pratiques en 6 mois, expertise avancée après 18 mois de pratique intensive.',

      selfReflection: 'Une bonne API est invisible pour le développeur frontend - elle fait simplement ce qu\'on attend. C\'est un art subtil qui demande de penser à la fois aux besoins actuels et futurs.',

      adviceToOthers: [
        'Respecter les verbes HTTP et codes de statut - c\'est le vocabulaire REST',
        'Documenter l\'API dès le début avec OpenAPI/Swagger',
        'Penser versionning dès la v1',
        'Tester exhaustivement avec Postman ou similaire',
        'Implémenter pagination et filtrage dès le départ'
      ],

      futureGoals: 'Explorer les architectures GraphQL pour comparer, approfondir la sécurité des APIs (OAuth2, JWT), et maîtriser les patterns d\'API gateway.',

      currentTraining: [
        'Formation sur la sécurité des APIs',
        'Étude des patterns d\'architecture API (gateway, BFF)',
        'Veille sur les standards OpenAPI et JSON:API'
      ],

      desiredLevel: 'Architecte API capable de concevoir des systèmes API complexes, scalables et sécurisés pour des applications critiques.',

      relatedProjects: [
        { name: 'API Interventions Médicales GE', link: '/projects#medical-api' },
        { name: 'API Qualité Image' },
        { name: 'Microservices Backend' }
      ]
    },

    // ========== COMPÉTENCES COMPORTEMENTALES ==========
    {
      id: 'agile',
      name: 'Méthodologies Agile',
      type: 'behavioral',
      icon: '🔄',
      color: '#10b981',

      definition: 'L\'agilité est une approche itérative et collaborative du développement logiciel, valorisant l\'adaptabilité, la communication et la livraison continue de valeur. Elle se manifeste principalement à travers Scrum et Kanban.',

      professionalContext: 'Chez GE Healthcare, l\'équipe IQ fonctionne en Scrum avec des sprints de 2 semaines. Cette méthodologie permet de s\'adapter rapidement aux besoins changeants des utilisateurs médicaux et de livrer régulièrement des fonctionnalités testées.',

      currentRelevance: 'En 2025, l\'agilité n\'est plus une option mais un standard dans l\'industrie tech. Les entreprises performantes ont toutes adopté des pratiques agiles adaptées à leur contexte.',

      anecdotes: [
        {
          title: 'Animation de cérémonies Scrum',
          description: 'Prise en charge de l\'animation des daily stand-ups et rétrospectives sprint pendant l\'absence du Scrum Master. Organisation des sessions, facilitation des discussions, et suivi des actions correctives.',
          result: 'Maintien de la vélocité de l\'équipe, amélioration de la communication inter-équipe, et résolution de plusieurs blocages organisationnels.',
          addedValue: 'Capacité à faciliter les échanges et à maintenir l\'équipe focalisée sur les objectifs, tout en créant un environnement bienveillant pour les retours constructifs.'
        },
        {
          title: 'Adaptation du processus aux besoins de l\'équipe',
          description: 'Proposition et mise en place d\'améliorations du processus Scrum suite aux rétrospectives : ajout de sessions de refinement, modification du Definition of Done, et introduction de pair programming sessions.',
          result: 'Réduction de 30% des bugs en production, amélioration de la qualité du code, et meilleure montée en compétences des juniors.',
          addedValue: 'Vision pragmatique de l\'agilité - adapter les pratiques au contexte plutôt que suivre dogmatiquement une méthode.'
        }
      ],

      masteryLevel: 75,
      importanceInProfile: 'Compétence transversale essentielle. Savoir travailler en agile est aujourd\'hui un prérequis pour tout développeur. Cette compétence facilite ma collaboration et ma capacité à livrer de la valeur rapidement.',

      acquisitionSpeed: 'Apprentissage progressif sur 2 ans de pratique. Les concepts sont simples, mais la maîtrise vient avec l\'expérience et l\'adaptation aux spécificités de chaque équipe.',

      selfReflection: 'L\'agilité n\'est pas une méthode rigide mais un état d\'esprit. Les meilleures équipes agiles savent adapter les pratiques à leur contexte plutôt que suivre aveuglément un framework.',

      adviceToOthers: [
        'Ne pas confondre agilité et anarchie - la discipline reste essentielle',
        'Les rétrospectives sont cruciales - c\'est là qu\'on s\'améliore',
        'Communiquer tôt et souvent pour éviter les surprises',
        'Livrer régulièrement plutôt que viser la perfection',
        'Embrasser le changement plutôt que le combattre'
      ],

      futureGoals: 'Obtenir une certification Scrum Master pour formaliser mes connaissances, et explorer les pratiques DevOps pour renforcer la livraison continue.',

      currentTraining: [
        'Préparation certification PSM I (Professional Scrum Master)',
        'Lecture de "Team Topologies" pour comprendre l\'organisation d\'équipe',
        'Participation active aux communautés agiles locales'
      ],

      desiredLevel: 'Scrum Master ou Agile Coach capable d\'accompagner des équipes dans leur transformation agile et d\'améliorer continuellement les processus.',

      relatedProjects: [
        { name: 'Tous les projets GE Healthcare' },
        { name: 'Amélioration continue du processus d\'équipe' }
      ]
    },

    {
      id: 'technical-communication',
      name: 'Communication Technique',
      type: 'behavioral',
      icon: '🎤',
      color: '#f59e0b',

      definition: 'La communication technique est la capacité à expliquer des concepts complexes de manière claire et adaptée à son audience, qu\'elle soit technique ou non. Elle inclut documentation, présentations, et échanges quotidiens.',

      professionalContext: 'Chez GE Healthcare, je dois régulièrement expliquer des choix techniques à des Product Owners non-techniques, présenter des solutions à l\'équipe, et documenter le code pour les futurs développeurs. Cette compétence est quotidienne.',

      currentRelevance: 'Dans un monde de plus en plus technique et distribué, savoir communiquer clairement est devenu aussi important que savoir coder. C\'est ce qui distingue un développeur d\'un senior.',

      anecdotes: [
        {
          title: 'Présentation technique aux stakeholders médicaux',
          description: 'Préparation et animation d\'une présentation pour des médecins et techniciens sur les nouvelles fonctionnalités de l\'application. Vulgarisation des concepts techniques, démonstrations live, et réponses aux questions.',
          result: 'Validation enthousiaste des fonctionnalités, remontées de besoins additionnels pertinents, et établissement d\'une relation de confiance avec les utilisateurs finaux.',
          addedValue: 'Capacité à parler le langage métier et à créer un pont entre le monde technique et médical, facilitant la compréhension mutuelle.'
        },
        {
          title: 'Rédaction de documentation technique',
          description: 'Création d\'une documentation complète pour la bibliothèque de composants Angular : architecture, guides d\'utilisation, exemples de code, et bonnes pratiques. Documentation vivante maintenue à jour.',
          result: 'Adoption rapide par toute l\'équipe (8 développeurs), réduction significative des questions récurrentes, et facilitation de l\'onboarding des nouveaux arrivants.',
          addedValue: 'Documentation claire, bien structurée et à jour - un atout rare qui démontre le souci de transmission des connaissances.'
        },
        {
          title: 'Sessions de formation interne',
          description: 'Animation de sessions de formation pour l\'équipe sur Angular avancé, RxJS, et bonnes pratiques de développement. Préparation de slides, exercices pratiques, et partage d\'expérience.',
          result: 'Montée en compétences visible de l\'équipe, amélioration de la qualité du code produit, et création d\'une culture d\'apprentissage continu.',
          addedValue: 'Pédagogie et patience pour expliquer des concepts complexes, adaptant le discours au niveau de chacun.'
        }
      ],

      masteryLevel: 80,
      importanceInProfile: 'Compétence différenciante majeure. Ma capacité à communiquer efficacement me permet de maximiser mon impact au-delà du code que j\'écris. C\'est un multiplicateur de force pour toute l\'équipe.',

      acquisitionSpeed: 'Compétence développée progressivement sur 3 ans. Les bases viennent naturellement, mais l\'excellence demande pratique et retours constructifs.',

      selfReflection: 'La communication technique n\'est pas un talent inné mais une compétence qui se travaille. Chaque présentation, chaque document est une opportunité de s\'améliorer.',

      adviceToOthers: [
        'Adapter son discours à l\'audience - technique ou non-technique',
        'Utiliser des métaphores et analogies pour expliquer le complexe',
        'Privilégier les schémas et visuels aux longs textes',
        'Demander des retours pour s\'améliorer continuellement',
        'Documenter pendant le développement, pas après'
      ],

      futureGoals: 'Devenir speaker reconnu dans la communauté Angular, publier des articles techniques, et développer mes compétences en storytelling technique.',

      currentTraining: [
        'Rédaction régulière d\'articles techniques sur mon blog',
        'Préparation de talks pour des meetups locaux',
        'Formation à la prise de parole en public'
      ],

      desiredLevel: 'Tech lead capable de communiquer efficacement avec tous les niveaux de l\'organisation, et speaker reconnu dans la communauté tech.',

      relatedProjects: [
        { name: 'Documentation Bibliothèque de Composants' },
        { name: 'Formations internes Angular' },
        { name: 'Présentations stakeholders' }
      ]
    },

    {
      id: 'ux-workshops',
      name: 'Ateliers de Conception UX',
      type: 'behavioral',
      icon: '✏️',
      color: '#8b5cf6',

      definition: 'Les ateliers de conception UX sont des sessions collaboratives visant à définir les besoins utilisateurs, esquisser les interfaces, et valider les choix de design avant le développement. Ils impliquent designers, développeurs et parties prenantes.',

      professionalContext: 'Dans le développement d\'applications médicales, comprendre les besoins réels des utilisateurs (médecins, techniciens) est critique. Les ateliers UX permettent de concevoir des interfaces intuitives adaptées à des environnements d\'utilisation stressants.',

      currentRelevance: 'En 2025, l\'approche user-centric est incontournable. Les entreprises qui négligent l\'UX perdent des utilisateurs. Les développeurs qui participent activement à la conception UX apportent une valeur unique.',

      anecdotes: [
        {
          title: 'Co-animation d\'un atelier de découverte utilisateur',
          description: 'Participation à un atelier avec 5 techniciens médicaux pour comprendre leur workflow quotidien et identifier les pain points de l\'application actuelle. Prise de notes, questions ouvertes, et observation terrain.',
          result: 'Découverte de 3 problèmes majeurs non identifiés auparavant, priorisation claire des fonctionnalités, et création d\'une roadmap produit alignée sur les vrais besoins.',
          addedValue: 'Regard technique permettant d\'évaluer immédiatement la faisabilité des demandes et de proposer des alternatives pragmatiques.'
        },
        {
          title: 'Prototypage rapide en atelier',
          description: 'Animation d\'une session de design sprint pour une nouvelle fonctionnalité critique. Wireframing collaboratif, prototypage rapide avec Figma, et tests utilisateurs le même jour.',
          result: 'Validation de l\'approche UX avant toute ligne de code, économie de plusieurs semaines de développement, et buy-in complet des stakeholders.',
          addedValue: 'Capacité à prototyper rapidement des interfaces fonctionnelles permettant des tests utilisateurs concrets.'
        }
      ],

      masteryLevel: 70,
      importanceInProfile: 'Compétence complémentaire précieuse. En tant que développeur frontend, participer à la conception UX me permet de mieux comprendre les décisions de design et de développer des interfaces vraiment adaptées.',

      acquisitionSpeed: 'Compétence acquise sur 18 mois par la participation régulière aux ateliers et l\'étude des méthodologies UX (Design Thinking, Design Sprint).',

      selfReflection: 'La frontière entre développement et UX s\'estompe. Les meilleurs développeurs frontend ont une sensibilité UX développée. Cette compétence me rend plus polyvalent et plus efficace.',

      adviceToOthers: [
        'Écouter vraiment les utilisateurs sans filtrer par le prisme technique',
        'Ne pas se précipiter sur les solutions - bien comprendre le problème',
        'Prototyper rapidement pour obtenir des retours concrets',
        'Inclure des développeurs dans les ateliers UX - leur regard est précieux',
        'Tester avec de vrais utilisateurs, pas avec l\'équipe interne'
      ],

      futureGoals: 'Approfondir mes connaissances en recherche utilisateur, maîtriser les outils de prototypage avancés, et devenir facilitateur d\'ateliers de Design Thinking.',

      currentTraining: [
        'Formation aux méthodologies de Design Thinking',
        'Apprentissage de Figma pour le prototypage',
        'Étude des principes de psychologie cognitive appliqués à l\'UX'
      ],

      desiredLevel: 'Développeur-designer hybride capable de mener des ateliers UX de bout en bout et de transformer les insights en interfaces fonctionnelles.',

      relatedProjects: [
        { name: 'Refonte UX Application Médicale', link: '/projects#ux-medical' },
        { name: 'Ateliers de découverte utilisateurs' },
        { name: 'Prototypes Figma validés' }
      ]
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.skillId = params['id'];
      this.skill = this.allSkills.find(s => s.id === this.skillId) || null;
    });
  }

  get technicalSkills(): SkillDetail[] {
    return this.allSkills.filter(s => s.type === 'technical');
  }

  get behavioralSkills(): SkillDetail[] {
    return this.allSkills.filter(s => s.type === 'behavioral');
  }
}
