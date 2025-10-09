import {
  Component,
  HostListener,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ActivatedRoute,
  ParamMap,
  Router,
  RouterModule,
} from '@angular/router';

type ProjectType = 'pro' | 'perso' | 'school';

interface ProjectArticle {
  presentation: string;
  context: {
    objectives: string;
    context: string;
    stakes: string;
    risks: string;
  };
  steps: string;
  actors: string;
  results: {
    personal: string;
    company: string;
  };
  future: {
    immediate: string;
    midterm: string;
    today: string;
  };
  critique: string;
}

interface Project {
  id: string;
  slug: string;
  title: string;
  image?: string;
  icon?: string;
  tags: string[];
  type: ProjectType;
  date: string;
  duration: string;
  colorClass: string;
  short: string;
  article: ProjectArticle;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Données des projets
  projects: Project[] = [
    {
      id: 'peakop',
      slug: 'peakop',
      title: 'PeakOp - Application Tablette',
      icon: '🏥',
      tags: [
        'Angular 17',
        'Material UI',
        'TypeScript',
        'Signals',
        'Imagerie médicale',
        'Cardiologie',
      ],
      type: 'pro',
      date: '2023 - 2025',
      duration: '2 ans',
      colorClass: 'text-cyan-400',
      short:
        "Feature innovante d'imagerie cardiaque pour générer des cartes de vaisseaux complètes en 2 clics.",
      article: {
        presentation: `PeakOp est une feature innovante développée pour les systèmes d'imagerie médicale GE Healthcare en cardiologie interventionnelle (angioplastie, pose de stents). Le problème médical résolu : lors d'une injection de produit de contraste (iode ou CO2), les vaisseaux apparaissent progressivement au fil de l'injection. Un vaisseau visible en début d'injection peut ne plus l'être à la fin, et inversement. Les médecins avaient besoin d'une synthèse complète de la phase d'injection pour obtenir une carte de vaisseaux exhaustive.

PeakOp permet de générer en 2 clics une image unique ("frame") qui agrège toute l'information vasculaire d'une séquence DSA (Digital Subtraction Angiography). Le médecin peut sélectionner une zone d'intérêt temporelle (ex: frames 15-45 sur 60), la raffiner, inverser les contrastes, et lancer un algorithme automatique qui trouve les bornes optimales pour maximiser la qualité de l'image. L'innovation majeure : les images sont affichées directement sur la tablette de contrôle, permettant au médecin de raffiner sans constamment lever la tête vers le grand écran (qui reste le "Legal Display Monitor" pour le diagnostic final, car seul lui respecte les standards de qualité médicale).`,

        context: {
          objectives: `Développer et intégrer une nouvelle feature dans un environnement existant (application tablette de contrôle des systèmes d'imagerie GE Healthcare) avec une UI/UX déjà définie, tout en respectant les contraintes médicales et techniques.

Objectifs spécifiques :
- Réduire drastiquement le temps de génération d'une carte de vaisseaux complète (de plusieurs manipulations manuelles à 2 clics)
- Améliorer le confort du praticien durant la procédure en affichant les images directement sur la tablette (réduction des mouvements tête haute/tête basse irritants)
- Offrir un workflow dédié et intuitif (sélection de zone d'intérêt, raffinement, comparaison d'images, algorithme automatique)
- Combler le retard technologique vis-à-vis de la concurrence qui proposait déjà des fonctionnalités similaires`,

          context: `Alternance de 2 ans chez GE Healthcare au sein d'une équipe pluridisciplinaire (Qualité Image, Software Serveur & Tablette, Programme). Projet existant sur lequel j'ai dû m'intégrer avec une base de code mature et une UI/UX déjà établie.

Contexte technique : La tablette sert de "manette" pour contrôler le système d'imagerie. Elle dispose d'un écran avec un player vidéo et des boutons d'action, mais les images haute qualité sont normalement affichées sur un grand écran séparé (Large Display Monitor). PeakOp innove en affichant aussi les images sur la tablette pour le raffinement, tout en gardant l'écran principal pour le diagnostic final.

Méthodologie : Développement en Agile avec sprints de 2 semaines, collaboration étroite avec mon tuteur (développeur algorithmes de traitement d'image backend), synchronisation régulière avec l'équipe tablette et l'équipe serveur, feedback utilisateurs collectés lors de démos avec cardiologues et application specialists.`,

          stakes: `Enjeu médical : Amélioration du confort et de l'efficacité du cardiologue interventionnel durant les procédures critiques (angioplastie, pose de stents). Une carte de vaisseaux complète facilite la prise de décision clinique et réduit la fatigue liée aux mouvements répétés de la tête.

Enjeu technique : Fiabilité critique car application médicale. Gestion des performances temps réel avec un léger lag acceptable (images envoyées sur tablette par requêtes HTTP, visualisation "asynchrone" qui ne permet pas le diagnostic mais seulement le raffinement). Respect strict des standards médicaux pour le Large Display Monitor.

Enjeu business : Feature intégrée dans le système d'imagerie vendu aux hôpitaux, différenciateur commercial important. Combler le retard technologique face aux concurrents qui proposaient déjà des fonctionnalités similaires. Argument de vente stratégique pour GE Healthcare.`,

          risks: `Risques techniques : Performances temps réel avec latence HTTP entre serveur et tablette. Stabilité de l'application sur du matériel médical embarqué. Complexité de l'intégration dans un environnement logiciel existant avec contraintes d'UI/UX pré-établies.

Risques métier : Disponibilité limitée des cardiologues pour tests et démos (emplois du temps très chargés). Validation des cas patients en cours durant toute la durée du projet, avec incertitude sur les retours terrain avant déploiement large.

Risques réglementaires : Certification médicale obligatoire (FDA, CE) en cours pendant le développement. Respect strict des normes de qualité d'image pour le diagnostic (LDM uniquement, pas la tablette). Processus de validation long et rigoureux avant mise en production.`,
        },

        steps: `Analyse et conception (3 mois) :
- Participation à des ateliers de conception avec l'équipe UX pour définir le workflow PeakOp
- Collaboration étroite avec des cardiologues lors de démos pour valider les wireframes et maquettes
- Étude de l'architecture existante de l'application tablette et identification des points d'intégration
- Définition des API REST nécessaires avec l'équipe backend (serveur d'imagerie)

Développement frontend (12 mois) :
- Création de composants Angular 17 standalone pour le workflow PeakOp (sélection de zone d'intérêt, trimming de frames, prévisualisation)
- Implémentation de la gestion d'état avec Signals (nouveauté Angular 17) pour la réactivité en temps réel
- Intégration de Material UI et des librairies internes GE Healthcare pour respecter la charte graphique existante
- Développement de la fonctionnalité d'affichage des images sur tablette (innovation majeure du projet)
- Implémentation des fonctionnalités de raffinement : inversion de contrastes, comparaison d'images, algorithme automatique de sélection des bornes optimales
- Communication avec le backend via API REST/HTTP pour récupérer les séquences DSA, déclencher le traitement, et afficher les résultats

Tests et validation (6 mois en parallèle du développement) :
- Tests unitaires et d'intégration avec Postman pour valider les flux API
- Tests internes avec l'équipe projet (Qualité Image, Software, Programme)
- Démos régulières avec cardiologues lors de leurs visites sur site pour recueillir feedback terrain
- Validation progressive avec des cas patients réels en environnement contrôlé
- Ajustements itératifs basés sur les retours utilisateurs (ergonomie, performances, clarté du workflow)

Collaboration et synchronisation (tout au long du projet) :
- Travail en étroite collaboration avec mon tuteur (mentoring technique, intégration des algorithmes backend)
- Synchronisation régulière avec l'équipe tablette (cohérence UI/UX, intégration du code)
- Coordination avec l'équipe serveur (APIs, performances, gestion des séquences d'imagerie)
- Présentations au Product Owner et au CTO pour validation des jalons`,

        actors: `Tuteur principal (Développeur Algorithmes de Traitement d'Image) :
Mentoring technique quotidien, intégration des algorithmes backend dans le workflow PeakOp, revue de code, guidage sur les choix d'architecture. Collaboration très étroite car mon tuteur développait les algorithmes de génération d'image "peak" que je devais intégrer côté frontend.

Équipe Tablette (3-4 développeurs) :
Synchronisation régulière sur l'intégration de ma feature dans la base de code existante, respect de l'architecture et des conventions de code, collaboration sur les composants partagés, tests d'intégration.

Équipe Software Serveur (2-3 développeurs backend) :
Définition collaborative des APIs REST nécessaires, coordination sur les formats de données (séquences DSA, métadonnées), gestion des performances et de la latence réseau, debugging des problèmes de communication frontend-backend.

Équipe UX Design :
Conseils sur l'ergonomie du workflow PeakOp, raffinement des maquettes basé sur les retours médecins, validation de la cohérence avec le design system existant.

Product Owner et Programme :
Définition des priorités fonctionnelles, priorisation du backlog, validation des user stories, présentations des démos, décisions sur les trade-offs fonctionnels vs techniques.

CTO (Chief Technology Officer) :
Présentations stratégiques des avancées du projet, validation des choix techniques majeurs, alignement avec la roadmap produit globale de GE Healthcare.

Cardiologues et Application Specialists :
Utilisateurs finaux testeurs lors de démos sur site, feedback terrain sur l'ergonomie et la pertinence clinique, validation de la valeur ajoutée médicale, suggestions d'améliorations basées sur leurs pratiques quotidiennes.

Équipe Réglementaire (indirectement) :
Validation des contraintes réglementaires (FDA, CE), respect des standards médicaux de qualité d'image (Large Display Monitor), processus de certification en cours pendant le développement.`,

        results: {
          personal: `Compétences techniques acquises :
- Maîtrise approfondie d'Angular 17 (standalone components, Signals pour la réactivité, architecture scalable)
- Expertise Material UI et intégration de librairies internes propriétaires
- Compréhension des enjeux de l'imagerie médicale (séquences DSA, standards de qualité LDM, contraintes temps réel)
- Développement d'interfaces critiques pour environnement médical (fiabilité, précision, ergonomie)

Soft skills développés :
- Autonomie technique dans un environnement complexe (seul développeur web de l'équipe pluridisciplinaire)
- Collaboration transverse avec des profils variés (algorithmes, backend, UX, médecins, management)
- Communication technique : démos régulières à des cardiologues, présentation au CTO, vulgarisation de concepts techniques
- Agilité et adaptabilité : sprints de 2 semaines, priorisation continue, ajustements fréquents basés sur feedback terrain

Fierté personnelle :
- Avoir livré une feature innovante et différenciante pour GE Healthcare sur un sujet aussi critique que l'imagerie cardiaque
- Retours très positifs des cardiologues et application specialists sur l'ergonomie et la valeur clinique
- Avoir réussi à afficher les images sur tablette (innovation technique majeure qui améliore concrètement le workflow médical)
- Avoir travaillé en totale autonomie sur la partie frontend tout en collaborant efficacement avec des experts d'autres domaines`,

          company: `Valeur business et produit :
- Feature stratégique intégrée dans les systèmes d'imagerie GE Healthcare vendus aux hôpitaux du monde entier
- Différenciateur commercial face à la concurrence (comblement du retard technologique)
- Argument de vente clé pour les équipes commerciales lors des démonstrations clients
- Potentiel d'augmentation de parts de marché sur le segment cardiologie interventionnelle

Impact utilisateur et clinique :
- Génération d'une carte de vaisseaux complète en 2 clics (vs plusieurs manipulations manuelles auparavant)
- Amélioration du confort du cardiologue durant les procédures (réduction des mouvements tête haute/tête basse irritants)
- Workflow dédié intuitif qui s'intègre naturellement dans les pratiques cliniques
- Feedback très positifs des médecins testeurs sur la pertinence et l'utilisabilité

Résultats techniques :
- Feature développée et stabilisée, prête pour déploiement en production (prévu janvier 2026)
- Validation en cours avec des cas patients réels en environnement contrôlé
- Architecture scalable qui facilitera l'ajout de futures évolutions (nouvelles modalités d'imagerie, améliorations algorithmiques)
- Intégration réussie dans un environnement logiciel complexe existant sans régression`,
        },

        future: {
          immediate: `État au départ de l'alternance (fin 2025) :
- Feature PeakOp développée, testée et validée techniquement, mais pas encore déployée en production
- Validation médicale et réglementaire (FDA, CE) en cours de finalisation
- Backlog d'améliorations mineures identifiées lors des derniers tests avec médecins (ergonomie, messages utilisateur, gestion d'edge cases)
- Documentation technique complète pour faciliter la maintenance future par l'équipe

Déploiement prévu janvier 2026 :
- Rollout progressif sur les systèmes d'imagerie GE Healthcare nouvellement installés
- Formation des application specialists pour accompagner les médecins
- Monitoring des premiers retours terrain pour ajustements rapides si nécessaire`,

          midterm: `Évolutions prévues (6 mois - 1 an après déploiement) :
- Intégration d'autres modalités d'imagerie
- Amélioration de l'algorithme automatique de détection des bornes optimales basée sur les retours terrain
- Optimisation des performances réseau pour réduire encore la latence d'affichage sur tablette`,

          today: `État actuel du projet (perspective post-alternance) :
- Feature PeakOp stabilisée et prête pour production, attendant validation réglementaire finale
- Déploiement imminent (janvier 2026) sur les nouveaux systèmes commercialisés
- L'équipe tablette GE Healthcare assure désormais la maintenance et les évolutions futures

Fierté du résultat :
- Feature fonctionnelle, testée et validée par les utilisateurs finaux (cardiologues)
- Contribution concrète à l'amélioration du workflow médical en cardiologie interventionnelle
- Projet qui sera déployé à l'échelle mondiale sur les systèmes GE Healthcare
- Expérience formatrice unique sur un projet à fort impact médical et business`,
        },

        critique: `Ce qui a bien fonctionné :

Méthodologie Agile et collaboration :
La méthodologie Agile avec sprints de 2 semaines a permis une grande flexibilité et des ajustements continus basés sur les retours médecins. La collaboration étroite avec mon tuteur (algorithmes backend) et les équipes transverses (tablette, serveur, UX) a facilité l'intégration dans un environnement complexe.

Tests itératifs avec utilisateurs finaux :
Les démos régulières avec cardiologues, bien que rares (disponibilité limitée), ont été extrêmement précieuses pour valider l'ergonomie et la pertinence clinique. Chaque feedback terrain a permis d'affiner le workflow et d'améliorer l'intuitivité.

Innovation technique réussie :
L'affichage des images directement sur la tablette (innovation majeure) a concrètement amélioré le confort des médecins. Ce choix technique audacieux s'est avéré pertinent et apprécié des utilisateurs.

Difficultés rencontrées :

Performances et latence réseau :
Gérer la latence HTTP entre serveur et tablette pour l'affichage des images a été un challenge constant. Trouver le bon équilibre entre réactivité perçue et qualité d'image a nécessité plusieurs itérations et optimisations.

Validation médicale longue et incertaine :
Le processus de validation réglementaire (FDA, CE) et la collecte de cas patients se sont étalés sur toute la durée du projet, créant une incertitude sur le calendrier de déploiement. Difficile de savoir si les retours terrain post-déploiement valideront complètement nos choix de conception.

Importance de la collaboration transverse :
Travailler avec des profils non-développeurs (physiciens, médecins, UX) enrichit énormément la compréhension du métier et améliore la qualité du produit final. Cultiver cette capacité de vulgarisation et de collaboration sera un atout majeur pour ma carrière.`,
      },
    },
    {
      id: 'pysim-web',
      slug: 'pysim-web',
      title: 'PYSIM Web - Viewer images médicales',
      icon: '👁️',
      tags: [
        'JavaScript Vanilla',
        'Flask',
        'PostgreSQL',
        'WebSocket',
        'Tailwind CSS',
        'Imagerie médicale',
      ],
      type: 'pro',
      date: '2024',
      duration: '1 an',
      colorClass: 'text-purple-400',
      short:
        'Application web pour tester et visualiser des rendus de chaîne image cardiaque en temps réel.',
      article: {
        presentation: `PYSIM Web est une application web développée pour simplifier les démonstrations et les tests de rendu de la chaîne d'imagerie médicale chez GE Healthcare. Le problème résolu : faire des démonstrations de rendus d'images cardiaques (fluoro/record) nécessitait auparavant beaucoup de préparation, de paramétrages complexes, et des connaissances en code. PYSIM Web permet de choisir un examen depuis une base de données représentative, de modifier interactivement les différents paramètres de la chaîne image (contraste, bruit, etc.), et de visualiser le rendu en temps réel.

L'application web (desktop) cible principalement les équipes IQ (Image Quality), marketing/sales, et application specialists. Elle facilite les démonstrations clients, le recueil de feedback terrain, et les tests de différents "looks" d'image sans nécessiter une configuration système complète. La valeur ajoutée principale : facilité d'utilisation et de diffusion par rapport aux solutions existantes qui nécessitaient des manipulations techniques complexes.`,

        context: {
          objectives: `Objectif principal : Se doter d'un outil web dédié pour faire des revues d'images simplifiées et accessibles à des profils non-développeurs (marketing, sales, application specialists).

Objectifs secondaires :
- Faciliter les démonstrations clients en permettant de montrer rapidement différents rendus de chaîne image sans configuration système lourde
- Recueillir du feedback terrain auprès des équipes commerciales et des utilisateurs finaux sur les préférences de rendu
- Tester et valider des "looks" d'image avant implémentation sur les systèmes de production
- Diffuser largement l'outil au sein de GE Healthcare pour aligner les équipes sur les rendus proposés`,

          context: `Contexte professionnel : Projet développé durant mon alternance chez GE Healthcare. Le workflow de revue d'images existait déjà, mais il nécessitait des compétences techniques avancées et beaucoup de préparation. La volonté était de créer un outil spécifique web, plus accessible et facile à diffuser.

Contexte technique : Application web monolithique développée avec Html/Css/JavaScript (frontend) et Python/Flask (backend), base de données PostgreSQL pour stocker les examens et paramètres. Communication frontend-backend via API REST et WebSocket pour la mise à jour temps réel des rendus. Utilisation de Tailwind CSS pour le styling. Développement en collaboration étroite avec mon tuteur.

Méthodologie : Développement "agile" (sprints informels, itérations régulières basées sur les retours internes). Seul côté développement avec guidage de mon tuteur, tests réguliers avec les équipes IQ et marketing pour validation des fonctionnalités.`,

          stakes: `Enjeux métier : Accélérer les cycles de démonstration et de validation des rendus d'image. Faciliter le travail des équipes commerciales qui peuvent montrer différents "looks" aux clients sans mobiliser un système complet. Améliorer le recueil de feedback terrain pour orienter les développements futurs de la chaîne image.

Enjeux techniques : Garantir une latence acceptable pour la mise à jour temps réel des rendus (WebSocket). Gérer la qualité d'affichage sachant que l'écran web n'est pas un écran DICOM certifié (usage démonstration/test uniquement, pas diagnostic). Sécuriser l'accès aux images médicales avec authentification robuste.

Enjeux de diffusion : Créer un outil web facilement accessible et partageable au sein de GE Healthcare, sans installation complexe. Permettre à des profils non-techniques (marketing, sales) de manipuler les paramètres de manière intuitive.`,

          risks: `Risques techniques anticipés : Latence réseau pour l'affichage temps réel des modifications de paramètres (géré via WebSocket). Qualité d'écran insuffisante pour évaluation précise (écran non-DICOM, mais acceptable pour démonstrations). Sécurité et authentification nécessaires pour accéder à des images médicales (même anonymisées).

Risques métier : Récupération des images représentatives et des settings utilisés par les médecins en conditions réelles (nécessite coordination avec les équipes terrain et les hôpitaux). Alignement des attentes entre équipes techniques (IQ) et commerciales (marketing/sales) sur les fonctionnalités prioritaires.

Risques réglementaires : Récupération et stockage d'images médicales, même anonymisées, nécessitent des précautions et potentiellement des validations réglementaires. Application non destinée au diagnostic (pas de certification LDM nécessaire), mais gestion responsable des données médicales.

Risques d'évolution : Besoin d'élargir à d'autres modalités d'imagerie (pas uniquement cardiaque) pour maximiser l'utilité de l'outil. Dépendance aux décisions managériales pour l'évolution et le déploiement large de l'outil.`,
        },

        steps: `Phase d'analyse et conception (2 mois) :
- Compréhension du workflow existant de revue d'images et identification des points de friction
- Discussions avec les équipes IQ et marketing pour définir les fonctionnalités essentielles
- Définition de l'architecture technique : application web monolithique, choix de JavaScript vanilla (simplicité et performances), Flask backend, PostgreSQL pour la persistance
- Création de wireframes basiques pour valider les interfaces principales (sélection d'examen, visualisation, formulaire de paramètres)

Phase de développement frontend (5 mois) :
- Développement en JavaScript vanilla (choix de ne pas utiliser de framework pour simplicité et performances)
- Système d'authentification : création de compte, login sécurisé
- Interface de sélection d'examen : récupération depuis la base de données représentative
- Player d'images médicales : affichage frame par frame, navigation fluide
- Formulaire interactif pour modifier les paramètres de la chaîne image (contraste, bruit, luminosité, etc.)
- Modes de visualisation multiples :
  - Côte à côte : comparaison de deux rendus simultanément
  - Slider : superposition de deux images avec curseur pour transition
  - Mode vidéo : lecture en boucle de la séquence avec paramètres appliqués
- Téléchargement des settings pour réutilisation ou partage
- Styling avec Tailwind CSS pour interface moderne et responsive
- Communication WebSocket pour mise à jour temps réel des rendus lors du changement de paramètres

Phase de développement backend (5 mois, en parallèle du frontend) :
- API REST Flask pour authentification, récupération des examens, gestion des paramètres
- WebSocket pour communication temps réel (envoi des paramètres, réception des images traitées)
- Intégration avec la chaîne de traitement d'image GE Healthcare (application des paramètres sur les images brutes)
- Base de données PostgreSQL pour stockage des comptes utilisateurs, examens disponibles, et historique des paramètres testés
- Sécurisation de l'accès aux images médicales (authentification, anonymisation)

Phase de tests et validation (2 mois, itératifs) :
- Tests internes avec mon tuteur et l'équipe IQ : validation des rendus, détection de bugs, ajustements de l'interface
- Tests avec les équipes marketing/sales : validation de l'intuitivité, recueil de feedback sur les fonctionnalités manquantes
- Tests de performance réseau : mesure de la latence WebSocket, optimisations si nécessaire
- Utilisation de damiers de test (1px pour 1px) pour vérifier la fidélité de l'affichage des images
- Ajustements itératifs basés sur les retours utilisateurs : simplification de certains formulaires, ajout de tooltips explicatifs, amélioration des modes de visualisation

Collaboration et synchronisation :
- Travail en binôme avec mon tuteur (architecture, choix techniques, debugging)
- Présentations régulières aux équipes IQ et marketing pour validation des avancées
- Coordination avec l'équipe backend existante pour intégration avec la chaîne de traitement d'image
- Documentation progressive pour faciliter la prise en main par les utilisateurs finaux`,

        actors: `Tuteur principal :
Collaboration quotidienne sur l'architecture technique, les choix de design, et le debugging. Mon tuteur m'a guidé sur l'intégration avec la chaîne de traitement d'image existante et sur les bonnes pratiques de développement web. Revues de code régulières et mentorat technique.

Équipe IQ (Image Quality) :
Utilisateurs finaux principaux. Ils ont fourni les spécifications métier (quels paramètres exposer, quels rendus tester), validé les résultats des rendus, et testé l'application régulièrement. Feedback technique sur la fidélité des rendus et les performances.

Équipe Marketing / Sales :
Utilisateurs finaux pour les démonstrations clients. Ils ont validé l'intuitivité de l'interface, suggéré des simplifications pour rendre l'outil accessible à des profils non-techniques, et fourni des cas d'usage réels (démonstrations types).

Application Specialists :
Utilisateurs finaux qui utilisent l'outil pour recueillir du feedback terrain auprès des médecins. Ils ont testé l'application en conditions réelles et remonté des besoins d'évolution (nouvelles modalités, plus d'images représentatives).`,
        results: {
          personal: `Compétences techniques acquises :
- Développement web full-stack de A à Z : JavaScript vanilla (frontend), Flask (backend), PostgreSQL (base de données)
- Maîtrise de la communication temps réel avec WebSocket (mise à jour dynamique des rendus)
- Compréhension des enjeux de l'imagerie médicale : formats DICOM, paramètres de chaîne image, visualisation d'images cardiaques
- Tailwind CSS pour un styling moderne et efficace
- Sécurisation d'une application web (authentification, gestion des sessions, accès sécurisé aux données médicales)

Soft skills développés :
- Développement en autonomie d'une application complète (seul développeur sur le projet, avec guidage tuteur)
- Recueil de besoins auprès d'utilisateurs variés (techniques IQ vs commerciaux marketing/sales)
- Adaptabilité : ajustements fréquents basés sur les retours terrain
- Vulgarisation technique : expliquer les choix techniques à des profils non-développeurs

Fierté personnelle :
- Avoir livré une application complète et utilisée réellement par les équipes GE Healthcare
- Application toujours maintenue et utilisée aujourd'hui (preuve de son utilité)
- Retours positifs des utilisateurs sur la facilité d'utilisation (objectif atteint)
- Avoir réussi à rendre accessible un workflow technique complexe à des profils non-techniques`,

          company: `Valeur métier et organisationnelle :
- Outil adopté par les équipes IQ, marketing, et application specialists pour leurs démonstrations et tests
- Simplification drastique du processus de revue d'images : ce qui nécessitait 30 minutes de préparation technique se fait maintenant en quelques clics
- Facilitation des démonstrations clients : les commerciaux peuvent montrer différents rendus en temps réel sans mobiliser un système d'imagerie complet
- Recueil de feedback terrain plus rapide et structuré grâce à l'outil

Impact utilisateur :
- Retours positifs des équipes internes sur l'intuitivité de l'interface
- Adoption naturelle de l'outil sans nécessiter de formation complexe
- Gain de temps mesurable sur les cycles de validation de rendus

Résultats techniques :
- Application déployée et stable, utilisée quotidiennement par plusieurs équipes
- Performances acceptables pour l'usage démonstration/test (latence WebSocket maîtrisée)
- Architecture scalable qui facilite l'ajout de nouvelles fonctionnalités (nouvelles modalités, nouvelles images)

Limitations et évolutions identifiées :
- Besoin de plus d'images représentatives dans la base de données (feedback utilisateurs)
- Souhait de récupérer automatiquement les images et settings depuis les systèmes de production (nécessite décisions managériales et validations réglementaires)
- Demande d'élargissement à d'autres modalités d'imagerie (pas uniquement cardiaque)`,
        },

        future: {
          immediate: `État au départ de l'alternance :
- Application stable et utilisée par les équipes IQ et marketing
- Fonctionnalités principales développées et validées (sélection d'examen, visualisation, paramétrage temps réel, modes de comparaison)
- Backlog d'améliorations identifiées : ajout de nouvelles images, récupération automatique depuis les systèmes, élargissement à d'autres modalités
- Documentation utilisateur basique créée pour faciliter l'onboarding de nouveaux utilisateurs

Évolutions prévues à court terme (décisions managériales en attente) :
- Enrichissement de la base de données d'examens représentatifs
- Amélioration de l'interface de sélection d'examen (filtres, recherche)
- Ajout de fonctionnalités de partage de settings entre utilisateurs`,

          midterm: `Évolutions envisagées (6 mois - 1 an après, décisions managériales nécessaires) :
- Récupération automatique des images et settings depuis les systèmes d'imagerie de production (nécessite coordination avec équipes terrain et validations réglementaires)
- Élargissement à d'autres modalités d'imagerie (neurologie, chirurgie vasculaire, etc.) pour maximiser l'utilité de l'outil au sein de GE Healthcare
- Déploiement plus large au sein de l'entreprise : actuellement utilisé par quelques équipes, potentiel pour adoption globale
- Ajout de fonctionnalités de reporting : historique des tests, comparaisons statistiques entre rendus, export de rapports pour documentation
- Les besoins identifiés (plus d'images, récupération auto, nouvelles modalités) nécessitent des ressources et validations qui seront décidées par le management.`,

          today: `État actuel du projet (perspective post-alternance) :
- L'application est toujours utilisée et maintenue par l'équipe GE Healthcare
- L'outil a rempli son objectif initial : simplifier les démonstrations et les tests de rendus d'image

Fierté du résultat :
- Plutôt fier d'avoir livré une application complète et utile, adoptée par les équipes
- Satisfaction d'avoir rendu accessible un workflow technique complexe à des profils non-développeurs
- Application qui continue de vivre après mon départ, preuve de sa pertinence
- Apprentissage complet du cycle de développement d'une application web full-stack en contexte professionnel`,
        },

        critique: `Ce qui a bien fonctionné :

Choix technologiques simples et efficaces :
JavaScript vanilla plutôt qu'un framework lourd a permis un développement rapide et des performances optimales. Flask pour le backend était un choix adapté pour un prototype qui devait être livré rapidement. La simplicité de la stack a facilité la maintenance et les évolutions.

Collaboration étroite avec les utilisateurs finaux :
Tests réguliers avec les équipes IQ et marketing ont permis d'ajuster l'interface au fil de l'eau et de prioriser les bonnes fonctionnalités. Le feedback terrain a été précieux pour rendre l'outil vraiment utilisable par des profils non-techniques.

Communication temps réel réussie :
L'utilisation de WebSocket pour la mise à jour dynamique des rendus a bien fonctionné et offre une expérience utilisateur fluide. Les utilisateurs apprécient de voir les changements de paramètres appliqués immédiatement.

Difficultés rencontrées :

Développement full-stack en autonomie :
Être seul développeur sur le projet a été formateur mais parfois difficile. Pas de pair programming, obligation de se débrouiller sur tous les aspects (frontend, backend, BDD, déploiement). Mon tuteur m'a guidé, mais sur certains problèmes techniques spécifiques, j'ai dû chercher par moi-même (documentation, Stack Overflow).

Gestion des attentes utilisateurs :
Les équipes IQ avaient des attentes techniques précises (fidélité des rendus, performances), tandis que les équipes marketing voulaient avant tout de la simplicité. Trouver le bon équilibre entre précision technique et facilité d'utilisation a nécessité des itérations et des compromis.

Récupération des images représentatives :
Constituer une base de données d'examens représentatifs a pris du temps et nécessité des coordinations avec les équipes terrain. Certains types d'examens manquaient, limitant l'utilité de l'outil pour certains cas d'usage.

Dépendance aux décisions organisationnelles :
Les évolutions majeures (récupération auto depuis systèmes, élargissement modalités) dépendent de décisions managériales et budgétaires. En tant qu'alternant, je n'avais pas de contrôle sur ces aspects, créant une incertitude sur la roadmap future de l'outil.`,
      },
    },
    {
      id: 'dashboard',
      slug: 'dashboard',
      title: 'Spotwater - Dashboard de monitoring',
      icon: '📊',
      tags: ['React', 'Node.js', 'MySQL', 'Data Visualization'],
      type: 'pro',
      date: '2023',
      duration: '4 mois',
      colorClass: 'text-blue-400',
      short:
        "Dashboard web pour visualiser les données de la base installée de systèmes d'imagerie médicale.",
      article: {
        presentation: `Le Dashboard "SpotWater" est une application web développée pour visualiser des données haut niveau issues des systèmes d'imagerie médicale de la base installée GE Healthcare. Le problème résolu : avant ce projet, il n'existait pas d'outil centralisé permettant aux équipes Image Quality, Base Installée, et Sales de visualiser facilement des données agrégées sur les systèmes déployés (nombre de systèmes par région, versions logicielles, performances moyennes, etc.).

Ce dashboard web permet d'afficher des graphiques et des tableaux de bord pour faciliter la prise de décision et le pilotage de la base installée. La valeur ajoutée : avoir un outil visuel et accessible pour des profils non-techniques (commerciaux, managers) plutôt que de manipuler des exports CSV ou des requêtes SQL.

Note importante : Ce projet était mon premier projet d'alternance, conçu principalement comme une opportunité de montée en compétences et d'exploration de technologies web (React, Node.js, MySQL). Il s'agissait d'un projet exploratoire visant à proposer des solutions de visualisation de données.`,

        context: {
          objectives: `Objectif principal : Développer un outil web de visualisation de données pour permettre aux équipes GE Healthcare (Image Quality, Base Installée, Sales) d'avoir une vue haut niveau sur les systèmes d'imagerie déployés.

Objectifs secondaires (pour moi en tant qu'alternant) :
- Monter en compétences sur le développement web full-stack (React, Node.js, MySQL)
- Explorer les technologies de data visualization (librairies de graphiques)
- Proposer des solutions de dashboarding adaptées aux besoins métier
- Apprendre à structurer un projet web de A à Z (architecture, APIs, base de données)

Pourquoi ce projet a été lancé :
- Besoin identifié par les équipes métier d'avoir un outil visuel plutôt que des exports CSV
- Opportunité pour moi de démarrer mon alternance sur un projet formateur permettant d'explorer et de proposer des choses
- Volonté de tester la faisabilité d'un outil de dashboarding avant d'investir des ressources importantes`,

          context: `Contexte professionnel : Premier projet de mon alternance chez GE Healthcare (2023, 4 mois). Projet exploratoire et formateur, conçu pour me permettre de monter en compétences sur les technologies web tout en répondant à un besoin métier identifié.

Contexte technique : Application web développée avec React (frontend), Node.js (backend), MySQL (base de données). Architecture simple et responsive pour être accessible sur desktop. Développement en autonomie avec guidage ponctuel de mon tuteur.

Méthodologie : Développement informel avec itérations basées sur les retours internes. Pas de méthodologie Agile stricte, plutôt un mode exploratoire avec objectifs hebdomadaires. Tests réguliers avec quelques utilisateurs pilotes (équipe Image Quality principalement).

Équipe : Développement principalement avec support de mon tuteur. Interactions ponctuelles avec les équipes métier (IQ, Base Installée) pour comprendre leurs besoins et recueillir du feedback.`,

          stakes: `Enjeux métier : Faciliter le pilotage de la base installée en offrant une vue visuelle des données. Permettre aux équipes commerciales et management d'identifier rapidement les tendances (systèmes nécessitant des mises à jour, régions avec le plus de systèmes, etc.).

Enjeux techniques : Gérer la récupération et l'agrégation de données issues de sources potentiellement hétérogènes. Créer des visualisations claires et pertinentes. Assurer des performances acceptables pour l'affichage de graphiques avec potentiellement beaucoup de données.

Enjeux de formation (pour moi) : Premier projet professionnel en développement web. Apprentissage de technologies que je ne maîtrisais pas au début de l'alternance (React, Node.js, MySQL, data visualization). Découverte du cycle complet de développement d'une application web.`,

          risks: `Risques techniques anticipés : Complexité à obtenir les données depuis les systèmes de production. Nécessite potentiellement des contrats de collecte de données et des autorisations réglementaires. Performances de l'application si les volumes de données deviennent importants.

Risques métier/organisationnels : Pour passer d'un prototype exploratoire à un véritable outil de production, il faudrait connecter l'application à un datalake centralisé, ce qui demande des ressources importantes (équipe data, infrastructure, maintenance). Le projet pourrait s'essouffler par manque de ressources ou de priorisation managériale.

Risques de portée (pour un alternant débutant) : Premier projet, courbe d'apprentissage importante sur les technologies utilisées. Risque de sous-estimer la complexité de certains aspects (récupération des données, architecture scalable). Dépendance forte aux décisions managériales sur l'avenir du projet.`,
        },

        steps: `Phase d'analyse et conception (3 semaines) :
- Compréhension des besoins des équipes Image Quality et Base Installée : quelles données visualiser, quels graphiques pertinents
- Exploration des technologies de data visualization (librairies de graphiques React)
- Définition de l'architecture technique : application web React + API Node.js + base MySQL
- Création de wireframes basiques pour valider les dashboards avec les utilisateurs pilotes

Phase de développement (3 mois) :
Technologies utilisées :
- Frontend : React pour l'interface utilisateur, librairie de graphiques (Recharts ou équivalent)
- Backend : Node.js avec Express pour les APIs REST
- Base de données : MySQL pour stocker les données agrégées des systèmes
- Autres : Axios pour les appels API, Bootstrap ou Tailwind pour le styling responsive

Développement frontend :
- Création de composants React pour afficher les différents types de graphiques (barres, courbes, camemberts)
- Mise en place du routing pour naviguer entre différents dashboards (vue d'ensemble, détail par région, détail par version logicielle)
- Interface responsive pour consultation sur desktop principalement
- Intégration de la librairie de graphiques et customisation pour correspondre à la charte GE Healthcare

Développement backend :
- API REST Node.js pour récupérer les données agrégées depuis la base MySQL
- Endpoints pour différentes vues : nombre de systèmes par région, répartition des versions logicielles, statistiques de performances
- Logique d'agrégation des données pour préparer les datasets nécessaires aux graphiques
- Gestion des erreurs et des cas limites (données manquantes, performances)

Base de données :
- Schéma MySQL pour stocker les données des systèmes (identifiant, région, version logicielle, métriques de performance)
- Scripts de peuplement de la base avec des données de test (données réelles anonymisées ou simulées)

Architecture :
- Architecture simple : frontend React qui consomme des APIs REST Node.js, qui interrogent la base MySQL
- Pas de gestion d'état complexe (Redux), utilisation des hooks React standard
- Communication backend via Axios et fetch

Phase de tests (2 semaines) :
- Tests manuels de l'interface et des graphiques
- Tests avec utilisateurs pilotes (équipe IQ) : validation de la pertinence des visualisations, ajustements des graphiques
- Tests de performance basiques : vérification que l'affichage reste fluide avec les volumes de données testés
- Utilisation de Postman pour tester les APIs REST

Déploiement :
- Déploiement sur un serveur local GE Healthcare pour tests internes
- Pas de mise en production large, projet resté en phase exploratoire

Fonctionnalités développées :
- Dashboard d'accueil : vue d'ensemble avec indicateurs clés (nombre total de systèmes, répartition géographique)
- Graphiques par région : nombre de systèmes installés par pays/région
- Graphiques par version logicielle : répartition des versions déployées, identification des systèmes nécessitant des mises à jour
- Tableaux de détail : liste des systèmes avec filtres et tri
- Export de données basique (CSV) pour analyses complémentaires`,

        actors: `Tuteur principal :
Guidage ponctuel sur l'architecture technique et les choix de technologies. Mon tuteur m'a laissé beaucoup d'autonomie (projet formateur) tout en étant disponible pour débloquer des situations complexes. Revues de code occasionnelles.

Équipe Image Quality :
Utilisateurs pilotes principaux. Ils ont exprimé les besoins initiaux de visualisation, validé les wireframes, et testé les premières versions de l'application. Feedback régulier sur la pertinence des graphiques et des métriques affichées.

Équipe Base Installée et Sales (interactions limitées) :
Utilisateurs finaux identifiés mais peu sollicités durant le développement (projet exploratoire). Quelques échanges pour comprendre leurs cas d'usage potentiels.

Manager / Décideurs :
Suivi de l'avancement du projet et décisions sur la priorisation. Le projet a finalement baissé dans les priorités managériales (manque de ressources pour passer à l'échelle de production).

Équipe Data / Infrastructure (interactions limitées) :
Pas d'interaction directe pendant le projet, mais identification de la dépendance critique : pour passer en production, il faudrait connecter l'application à un datalake centralisé, nécessitant des ressources data et infrastructure importantes.`,

        results: {
          personal: `Compétences techniques acquises (premier projet, apprentissages fondamentaux) :
- Découverte du développement web full-stack : React (frontend), Node.js (backend), MySQL (base de données)
- Compréhension de l'architecture d'une application web moderne (APIs REST, communication frontend-backend)
- Maîtrise des librairies de data visualization pour créer des graphiques pertinents
- Apprentissage de la structuration d'un projet web de A à Z (conception, développement, tests, déploiement)
- Premiers pas dans la gestion d'une base de données relationnelle (schéma, requêtes SQL, performances)

Soft skills développés :
- Autonomie dans l'apprentissage de nouvelles technologies (documentation, tutoriels, Stack Overflow)
- Recueil de besoins auprès d'utilisateurs métier (équipe IQ)
- Adaptabilité face à un projet exploratoire sans spécifications strictes
- Gestion de la frustration quand le projet s'essouffle (décisions managériales, priorisation)

Fierté personnelle :
- Avoir livré mon premier projet professionnel complet en développement web
- Avoir appris énormément de technologies en 4 mois (React, Node, MySQL, data viz)
- Prototype fonctionnel qui a permis de valider (ou non) la pertinence d'investir davantage dans ce type d'outil
- Base solide de compétences web qui m'a servi pour mes projets suivants (PeakOp, PYSIM Web)`,

          company: `Valeur exploratoire et stratégique :
- Prototype fonctionnel qui a permis d'explorer la faisabilité d'un outil de dashboarding pour la base installée
- Identification des dépendances critiques pour passer en production : nécessité d'un datalake, contrats de collecte de données, ressources data/infra
- Validation (ou invalidation) de certains choix techniques et métier avant d'investir massivement

Résultats concrets limités (projet exploratoire) :
- Application testée en interne par quelques utilisateurs pilotes (équipe IQ principalement)
- Feedback positif sur l'utilité potentielle d'un tel outil, mais constat des limites du prototype (manque de données réelles, performances à valider à l'échelle)
- Pas de déploiement large, projet resté en phase exploratoire

Raisons de l'essoufflement du projet :
- Complexité majeure : obtenir des données réelles depuis les systèmes de production nécessite des contrats de collecte et des autorisations réglementaires complexes
- Ressources nécessaires pour passer en production : connexion à un datalake, équipe data dédiée, infrastructure scalable
- Priorisation managériale : le projet a baissé dans les priorités face à des projets plus critiques (PeakOp, PYSIM Web)
- Réalité d'un projet exploratoire : son objectif était de tester la faisabilité, mission accomplie même si le résultat est "le projet n'est pas viable en l'état avec les ressources actuelles"

Valeur pour mes projets suivants :
- Base de compétences web acquise qui m'a permis d'être opérationnel rapidement sur PeakOp et PYSIM Web
- Compréhension des contraintes organisationnelles et stratégiques (priorisation, ressources, complexité de la collecte de données)`,
        },

        future: {
          immediate: `État à la fin du projet (après 4 mois) :
- Prototype fonctionnel développé et testé en interne avec quelques utilisateurs pilotes
- Application non déployée en production large, restée en environnement de test
- Identification claire des blocages pour passer à l'échelle : manque de données réelles, nécessité d'un datalake, ressources importantes requises
- Projet mis en pause par décision managériale (baisse de priorité)

Backlog non réalisé :
- Connexion à un datalake pour accéder aux données réelles de la base installée
- Amélioration des performances pour gérer de gros volumes de données
- Ajout de nouveaux dashboards demandés par les équipes Sales et Base Installée
- Sécurisation de l'accès (authentification, gestion des droits utilisateurs)`,

          midterm: `Évolutions envisagées mais non réalisées (6 mois - 1 an après) :
- Si le projet avait été priorisé : connexion au datalake GE Healthcare, enrichissement des sources de données, déploiement large aux équipes métier
- Ajout de fonctionnalités avancées : alertes automatiques, export de rapports personnalisés, comparaisons historiques
- Intégration avec d'autres outils GE Healthcare pour créer un écosystème de dashboards

Réalité du projet :
- Le projet s'est essoufflé faute de ressources et de priorisation managériale
- Les complexités identifiées (obtention des données, contrats de collecte, ressources data/infra) ont été des freins insurmontables à court terme
- D'autres projets plus critiques (PeakOp, PYSIM Web) ont pris la priorité

Leçons organisationnelles :
- En entreprise, tous les projets ne vont pas jusqu'au bout : c'est normal et ça ne remet pas en question la valeur du travail effectué
- Un projet exploratoire peut avoir du succès même s'il ne va pas en production : son objectif était de tester la faisabilité, et le résultat ("non viable en l'état") est une information précieuse pour l'entreprise`,

          today: `État actuel du projet (perspective post-alternance) :
- Le projet n'est probablement plus maintenu (baisse de priorité confirmée après mon départ)
- Je n'ai pas de nouvelles récentes sur une éventuelle reprise du projet
- Le prototype a rempli son rôle exploratoire : identifier la faisabilité et les contraintes d'un tel outil

Bilan personnel :
- Projet formateur qui m'a permis de découvrir le développement web full-stack et de monter en compétences rapidement
- Première expérience de la réalité des projets en entreprise : tous ne vont pas en production, et c'est normal
- Compétences acquises réutilisées avec succès sur mes projets suivants (PeakOp, PYSIM Web)
- Pas de regret : le projet a rempli son objectif initial (montée en compétences + exploration de faisabilité)

Fierté mesurée mais réaliste :
- Fier d'avoir livré mon premier projet professionnel, même s'il n'est pas allé en production
- Compréhension mature qu'un projet peut avoir de la valeur même s'il ne devient pas un produit final
- Apprentissages techniques et organisationnels précieux pour la suite de mon alternance`,
        },

        critique: `Ce qui a bien fonctionné :

Projet formateur idéal pour démarrer une alternance :
En tant que premier projet, le Dashboard m'a permis de découvrir le développement web full-stack dans un contexte peu stressant (pas de deadline critique, pas d'utilisateurs en production). J'ai pu apprendre à mon rythme, expérimenter, et me tromper sans conséquences graves.

Autonomie et exploration :
Mon tuteur m'a laissé beaucoup d'autonomie pour explorer les technologies (React, Node, MySQL) et proposer des solutions. Cette liberté m'a obligé à apprendre par moi-même et à développer ma débrouillardise (documentation, Stack Overflow, tutoriels).

Validation d'hypothèses métier :
Le prototype a permis de valider (ou invalider) certaines hypothèses sur l'utilité d'un outil de dashboarding. Même si le projet ne s'est pas concrétisé, les apprentissages organisationnels (complexité de la collecte de données, nécessité d'un datalake) sont précieux pour l'entreprise.

Difficultés rencontrées :

Courbe d'apprentissage importante (premier projet web) :
Apprendre React, Node.js, et MySQL simultanément a été intense. Beaucoup de temps passé à comprendre les bases (composants React, APIs REST, requêtes SQL) avant de pouvoir être productif. Certaines journées frustrantes où je bloquais sur des problèmes basiques faute d'expérience.

Manque de données réelles :
Travailler avec des données de test ou simulées limite l'utilité du prototype. Les utilisateurs pilotes avaient du mal à évaluer la pertinence réelle de l'outil sans données de production. Cela a réduit l'engagement des équipes métier.`,
      },
    },
    {
      id: 'gamesup',
      slug: 'gamesup',
      title: 'GamesUP - Plateforme e-commerce',
      icon: '🎲',
      tags: [
        'Spring Boot',
        'Spring Security',
        'FastAPI',
        'KNN',
        'Machine Learning',
        'Hibernate',
      ],
      type: 'school',
      date: '2025',
      duration: '1 mois',
      colorClass: 'text-orange-400',
      short:
        "Refonte d'une API e-commerce avec système de recommandation par Machine Learning (ISCOD).",
      article: {
        presentation: `GamesUP est une plateforme de vente de jeux de société en ligne développée dans le cadre de mon titre d'Expert en Ingénierie du Logiciel à l'ISCOD. Le projet simule un contexte d'urgence : le backend est obsolète, un stagiaire a tenté de le refaire mais le code est inutilisable, et je dois intervenir pour livrer rapidement une API fonctionnelle.
        L'objectif était de refondre complètement l'API Spring Boot (architecture, sécurité, tests) et d'implémenter un système de recommandation intelligent basé sur le Machine Learning (algorithme KNN via une API Python FastAPI). Le projet évalue 4 compétences clés : architecture logicielle, qualité du code, tests, et intégration de Machine Learning. Projet académique obligatoire réalisé en solo sur environ 1 mois. Contexte fictif mais réaliste : refactoriser du code legacy, respecter les principes SOLID, sécuriser avec Spring Security, tester avec couverture de code, et intégrer une API Python pour les recommandations ML.`,

        context: {
          objectives: `Objectif principal : Valider des compétences académiques  pour obtenir mon titre d'Expert en Ingénierie du Logiciel ISCOD.

Objectifs techniques :
- Refondre l'API Spring Boot obsolète avec une architecture cohérente respectant les principes SOLID
- Mettre en place la sécurité avec Spring Security (rôles CLIENT et ADMIN)
- Implémenter des tests unitaires et d'intégration pour garantir la non-régression
- Créer une API Python FastAPI avec algorithme KNN pour recommandations de jeux basées sur le ML
- Assurer la communication Spring et Python pour envoyer données utilisateurs et recevoir recommandations
- Documenter l'architecture avec diagrammes UML (architecture, classes, composants, séquence)

Contexte du scénario académique :
L'énoncé simulait une situation d'urgence : backend obsolète, code stagiaire inutilisable mais le PDG impose de le reprendre et l'améliorer. Mission = identifier les faiblesses du code legacy, redéfinir l'architecture REST modulable, sécuriser, tester, et ajouter un système de recommandation ML efficace.`,

          context: `Contexte académique : Étude de cas du titre Expert en Ingénierie du Logiciel ISCOD (2024, 1 mois). Projet solo obligatoire évalué sur 4 compétences (architecture, qualité code, tests, ML).

Contexte technique : API Spring Boot pour backend e-commerce (catalogue jeux, utilisateurs, commandes, recherche). API Python FastAPI pour recommandations ML (algorithme KNN). Base de données avec Hibernate. Architecture REST respectant SOLID. Sécurité Spring Security avec rôles (CLIENT : achats, ADMIN : gestion clients/commandes).

Scénario pédagogique : Le projet simulait une refonte d'urgence. Code "stagiaire" fourni avec mauvaises pratiques intentionnelles (architecture monolithique, pas de séparation des responsabilités, code couplé). Objectif = identifier ces faiblesses et refactoriser proprement.

Livrables attendus : Code Spring Boot refactoré, API Python avec KNN, tests avec rapports de couverture, documentation complète (diagrammes UML, explications SOLID, réflexion bonnes/mauvaises pratiques).`,

          stakes: `Enjeux académiques : Validation de 4 compétences obligatoires pour obtenir le titre ISCOD. Évaluation stricte sur l'architecture (SOLID), la qualité du code, les tests de non-régression, et l'intégration ML. Si une compétence n'est pas validée, le titre n'est pas obtenu.

Enjeux techniques : Démontrer la maîtrise de l'architecture logicielle (refactoring d'un code legacy vers une architecture propre et modulable). Sécuriser une API REST avec Spring Security. Écrire des tests garantissant la non-régression. Intégrer un algorithme de Machine Learning (KNN) dans une API Python et assurer la communication inter-APIs.

Enjeux d'apprentissage : Découvrir le Machine Learning appliqué (algorithme KNN pour recommandations). Approfondir Spring Security (authentification, autorisation, rôles). Pratiquer la refactorisation de code legacy vers une architecture SOLID. Comprendre l'importance des tests automatisés pour garantir la stabilité lors de refactoring.`,

          risks: `Risques académiques : Ne pas respecter les principes SOLID entraînerait la non-validation de la compétence C.14 (architecture). Tests insuffisants ou couverture trop faible = non-validation de C.17 (tests). Algorithme KNN mal implémenté ou communication Spring ↔ Python défaillante = non-validation de C.18 (ML).

Risques techniques : Difficulté à refactoriser du code legacy sans tout casser (risque de régression, d'où l'importance des tests). Configuration Spring Security complexe (JWT ? Session-based ? Gestion des rôles CLIENT/ADMIN). Implémentation de l'algorithme KNN sans être expert en ML (documentation scikit-learn nécessaire). Communication HTTP entre Spring et Python (gestion des formats JSON, gestion des erreurs).

Risques de gestion du temps : Projet solo sur 1 mois avec 4 grandes parties (refactoring Spring, sécurité, tests, ML Python). Risque de sous-estimer le temps nécessaire pour chaque partie. Équilibrage difficile entre refactoring backend, tests, et développement de l'API Python ML.`,
        },

        steps: `Phase d'analyse du code legacy (1 semaine) :
- Analyse du code "stagiaire" fourni : identification des mauvaises pratiques (architecture monolithique, couplage fort, pas de séparation Controller/Service/Repository, logique métier dans les controllers, pas de DTO, pas de gestion d'erreurs)
- Identification des entités métier : Client, Jeu, Éditeur, Auteur, Commande, et leurs relations
- Conception de la nouvelle architecture : architecture en couches (Controller → Service → Repository), respect SOLID (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion)
- Rédaction des diagrammes UML : diagramme d'architecture (Spring ↔ Python ↔ BDD), diagramme de classes (entités JPA avec relations), diagramme de composants (modules Spring, FastAPI, Angular), diagramme de séquence (flux d'authentification, flux de recommandation)

Phase de refactoring API Spring Boot (2 semaines) :
- Restructuration complète du code en architecture en couches : Controllers (endpoints REST), Services (logique métier), Repositories (accès BDD via Spring Data JPA)
- Création des entités JPA avec Hibernate : Client, Jeu, Éditeur, Auteur, Commande, avec annotations (@Entity, @ManyToOne, @OneToMany, @ManyToMany)
- Implémentation des fonctionnalités CRUD : gestion du catalogue de jeux, enregistrement des utilisateurs, gestion des commandes, système de recherche de jeux (critères multiples)
- Mise en place de Spring Security : authentification avec JWT ou session-based, gestion des rôles CLIENT (accès aux achats) et ADMIN (accès liste clients, commandes, gestion catalogue), protection des endpoints avec @PreAuthorize
- Respect des principes SOLID : chaque classe a une seule responsabilité, utilisation d'interfaces pour découplage, injection de dépendances via constructeurs

Phase de tests (1 semaine) :
- Rédaction de tests unitaires avec JUnit 5 et Mockito : tests des services (logique métier isolée avec mocks des repositories)
- Rédaction de tests d'intégration avec Spring Boot Test : tests des controllers avec MockMvc (simulation des requêtes HTTP, vérification des réponses JSON)
- Couverture de code avec JaCoCo : génération des rapports de couverture (instructions, branches), objectif de couverture élevée pour garantir la non-régression lors du refactoring
- Note : Seule l'API Spring est testée, pas l'API Python (selon l'énoncé)

Phase de développement API Python FastAPI + ML (1 semaine) :
- Création de l'API Python FastAPI : endpoints pour recevoir données utilisateurs (historique d'achats, notes) et retourner recommandations de jeux
- Implémentation de l'algorithme KNN (K-Nearest Neighbors) avec scikit-learn : algorithme de recommandation basé sur la similarité entre utilisateurs (collaborative filtering) ou entre jeux (content-based filtering)
- Identification des données nécessaires pour le ML : historique d'achats utilisateurs, notes/avis sur les jeux, catégories de jeux, éditeurs, auteurs (features pour calculer la similarité)
- Note : Manque de données réelles (anciennes versions du site peu exploitables selon l'énoncé), donc création de données simulées pour tester l'algorithme
- Communication Spring ↔ Python : API Spring envoie requête HTTP POST à l'API Python avec données utilisateur (format JSON), API Python retourne liste de jeux recommandés (IDs ou noms de jeux)

Phase de documentation (tout au long du projet) :
- Rédaction du document de synthèse : diagrammes UML (architecture, classes, composants, séquence), explications sur le respect des principes SOLID (exemples concrets de refactoring), rapports de couverture de tests (captures d'écran JaCoCo), explication du système de recommandation ML (algorithme KNN, données utilisées, communication Spring ↔ Python)
- Réflexion critique : bonnes pratiques appliquées (architecture SOLID, tests automatisés, sécurité), mauvaises pratiques du code legacy corrigées (couplage, responsabilités multiples, pas de tests)

Livrables finaux remis :
- Code Spring Boot refactoré (repository Git)
- Code API Python FastAPI avec algorithme KNN
- Rapports de couverture de tests (JaCoCo)
- Document de synthèse avec diagrammes UML et explications détaillées`,

        actors: `Développement solo :
Projet académique réalisé intégralement seul. Aucun accompagnement technique. Recherche de solutions via documentation officielle (Spring Boot, Spring Security, FastAPI, scikit-learn), tutoriels ML (algorithme KNN), Stack Overflow, et expérimentation personnelle.

Évaluateurs ISCOD :
Le projet a été évalué selon une grille stricte de 4 compétences (C.14 architecture, C.16 qualité, C.17 tests, C.18 ML). Les évaluateurs ont vérifié l'architecture SOLID (diagrammes UML, code structuré), la qualité du code refactoré, la couverture des tests, et l'implémentation fonctionnelle du système de recommandation ML.

Scénario fictif (contexte pédagogique) :
L'énoncé incluait un scénario avec PDG, stagiaire incompétent, urgence de livraison. En réalité, c'était un exercice académique simulant un contexte professionnel réaliste : reprendre du code legacy, refactoriser sous pression, et livrer rapidement une solution de qualité.`,

        results: {
          personal: `Compétences techniques acquises :
- Maîtrise de l'architecture logicielle : refactoring d'un code monolithique vers une architecture en couches respectant SOLID
- Approfondissement de Spring Security : authentification, autorisation, gestion des rôles (CLIENT, ADMIN)
- Découverte du Machine Learning appliqué : algorithme KNN pour recommandations, utilisation de scikit-learn, compréhension du collaborative filtering
- Amélioration de mes compétences en tests : tests unitaires (JUnit, Mockito), tests d'intégration (MockMvc), couverture de code (JaCoCo)
- Compréhension de l'importance du refactoring : transformer un code legacy en code maintenable et testable`,

          company: `Valeur académique :
- Validation de 4 compétences obligatoires pour obtenir le titre d'Expert en Ingénierie du Logiciel ISCOD
- Démonstration de la maîtrise de l'architecture logicielle (SOLID), de la qualité du code, des tests de non-régression, et de l'intégration ML
- Documentation technique complète (diagrammes UML, rapports de tests, réflexions sur bonnes/mauvaises pratiques)`,
        },

        future: {
          immediate: `État à la fin du projet (après 1 mois) :
- Tous les livrables académiques remis : code Spring Boot refactoré, API Python avec KNN, tests avec rapports de couverture, documentation complète avec diagrammes UML
- Validation des 4 compétences académiques.
- Projet archivé après évaluation (contexte académique, pas d'évolution prévue)`,

          midterm: `Évolutions non prévues :
Le projet était un projet académique ponctuel, pas destiné à évoluer après évaluation. GamesUP ne sera pas maintenu ou déployé en production.

Apprentissages réutilisés :
Les compétences acquises sur ce projet (architecture SOLID, Spring Security, tests rigoureux, ML) ont été directement réutilisées sur mes projets suivants. La découverte du Machine Learning m'a ouvert des perspectives sur l'IA appliquée aux projets web.`,

          today: `État actuel du projet :
- Projet archivé après validation académique
- Repository Git conservé comme démonstration de compétences (architecture SOLID, Spring Security, ML)
- Aucune maintenance prévue (projet académique non destiné à la production)

Bilan personnel :
- Validation réussie des 4 compétences ISCOD, contribution à l'obtention de mon titre d'Expert en Ingénierie du Logiciel
- Découverte du Machine Learning appliqué (algorithme KNN pour recommandations) qui m'a beaucoup intéressé
- Compréhension approfondie de l'architecture logicielle et des principes SOLID grâce au refactoring du code legacy
- Projet académique exigeant mais formateur

Utilité post-formation :
Le projet sert de démonstration de compétences sur mon portfolio et GitHub : il montre concrètement ma maîtrise de l'architecture SOLID, Spring Security, tests automatisés, et intégration de Machine Learning (KNN).`,
        },

        critique: `Ce qui a bien fonctionné :

Refactoring structuré du code legacy :
Partir d'un code "stagiaire" volontairement mal écrit m'a permis d'identifier concrètement les mauvaises pratiques (couplage, responsabilités multiples, pas de séparation des couches) et de les corriger en appliquant SOLID. Exercice très formateur pour comprendre la différence entre un code "qui fonctionne" et un code maintenable et testable.

Découverte du Machine Learning appliqué :
Implémenter un algorithme KNN pour recommandations de jeux était nouveau et intéressant. Comprendre le collaborative filtering (recommander des jeux similaires à ce que l'utilisateur a aimé) m'a ouvert des perspectives sur l'IA appliquée aux projets web. Scikit-learn était relativement simple à utiliser avec une bonne documentation.

Difficultés rencontrées :

Complexité de Spring Security :
Mettre en place l'authentification et la gestion des rôles (CLIENT, ADMIN) avec Spring Security a été complexe. Configuration JWT ou session-based ? Comment protéger les endpoints spécifiques ? Beaucoup de documentation à lire et d'erreurs de configuration avant d'avoir quelque chose de fonctionnel.

Algorithme KNN sans expertise ML :
Implémenter un algorithme de Machine Learning sans être expert en ML était intimidant au début. Comprendre le principe du KNN (K-Nearest Neighbors), choisir les bonnes features (données utilisées pour calculer la similarité), et tester l'algorithme avec des données simulées a nécessité beaucoup de recherches et d'expérimentation.`,
      },
    },
    {
      id: 'mpmt',
      slug: 'mpmt',
      title: 'MPMT - Gestion de Projet',
      icon: '📋',
      tags: [
        'Angular',
        'Spring Boot',
        'PostgreSQL',
        'Docker',
        'GitHub Actions',
      ],
      type: 'school',
      date: '2025',
      duration: '2 mois',
      colorClass: 'text-amber-400',
      short:
        'Application de gestion de projet collaboratif développée en contexte académique (ISCOD).',
      article: {
        presentation:
          'MPMT (My Project Management Tool) est une application web de gestion de projet collaboratif développée dans le cadre de mon titre d\'Expert en Ingénierie du Logiciel à l\'ISCOD. Le projet évalue le bloc de compétences "Intégration, industrialisation et déploiement de logiciel".\n' +
          '\n' +
          "L'application permet à des équipes de développement de planifier, suivre et collaborer sur des projets. Les utilisateurs peuvent créer des projets, inviter des membres avec différents rôles (Administrateur, Membre, Observateur), gérer des tâches avec statuts et priorités, et recevoir des notifications par email.\n" +
          '\n' +
          "Ce projet académique était obligatoire et visait à valider trois compétences clés : développement full-stack (C.10), automatisation de la construction avec CI/CD (C.12), et industrialisation via Docker (C.13). Réalisé en solo sur environ 1 mois, il s'agit d'un projet relativement simple mais complet couvrant toutes les étapes du cycle de développement moderne.",
        context: {
          objectives:
            'Objectif principal : Valider le bloc de compétences "Intégration, industrialisation et déploiement de logiciel" pour obtenir mon titre d\'Expert en Ingénierie du Logiciel ISCOD.\n' +
            '\n' +
            'Objectifs techniques :\n' +
            '- Développer une application full-stack Angular + Spring Boot\n' +
            '- Implémenter un système de gestion de projet avec rôles et permissions\n' +
            '- Mettre en place des tests automatisés (couverture 60% minimum)\n' +
            "- Dockeriser l'application et créer une pipeline CI/CD\n" +
            '\n' +
            'Pourquoi ce projet :\n' +
            '- Projet académique obligatoire pour valider mon titre ISCOD\n' +
            '- Évaluation sur livrables concrets : repository Git, schéma BDD, Dockerfiles, pipeline CI/CD, rapports de tests',
          context:
            'Contexte académique : Étude de cas du titre Expert en Ingénierie du Logiciel ISCOD (2024, 1 mois). Projet obligatoire évalué sur des livrables techniques précis (code, tests, Docker, CI/CD, documentation).\n' +
            '\n' +
            'Contexte technique : Application full-stack classique. Backend Spring Boot avec API REST, frontend Angular, base de données PostgreSQL. Architecture en couches (Controller → Service → Repository). Pas de Spring Security (non exigé dans le cahier des charges académique).\n' +
            '\n' +
            "Méthodologie : Développement en suivant l'énoncé fourni (user stories et guidelines techniques). Livrables attendus : schéma BDD, script SQL, repository Git, Dockerfiles (front + back), pipeline GitHub Actions, rapports de couverture de tests (frontend + backend), README avec procédure de déploiement.\n" +
            '\n',
          stakes:
            "Enjeux académiques : Validation obligatoire du bloc de compétences pour obtenir mon titre ISCOD. Évaluation sur 3 compétences clés (C.10, C.12, C.13). Livrables techniques précis attendus : si un livrable manque (Dockerfile, pipeline CI/CD, rapports de tests), la compétence n'est pas validée.\n" +
            '\n' +
            'Enjeux techniques : Démontrer la maîtrise du cycle complet de développement moderne : conception (BDD), développement full-stack (Angular + Spring), tests automatisés (60% couverture minimum), industrialisation (Docker), CI/CD (GitHub Actions).\n' +
            '\n' +
            "Enjeux d'apprentissage : Découvrir l'industrialisation logicielle (Docker, CI/CD) que je n'avais pas vraiment pratiquée en alternance. Comprendre l'importance des tests automatisés et de la couverture de code. Apprendre à documenter un processus de déploiement pour d'autres développeurs.",
          risks:
            'Risques académiques : Ne pas livrer tous les livrables attendus (schéma BDD, Dockerfiles, pipeline CI/CD, rapports de tests) entraînerait la non-validation des compétences. Oublier un aspect (par exemple ne pas pusher les images Docker sur Docker Hub comme demandé) serait pénalisant.\n' +
            '\n' +
            'Risques techniques : Difficulté à atteindre 60% de couverture de tests (exigence académique stricte). Configuration Docker et GitHub Actions potentiellement complexe pour un premier projet avec ces outils. Communication frontend Angular ↔ backend Spring Boot (gestion CORS, formats JSON).\n' +
            '\n' +
            "Risques de gestion du temps : Projet sur 1 mois avec développement full-stack + tests + Docker + CI/CD. Risque de sous-estimer le temps nécessaire pour l'industrialisation (Docker, pipeline CI/CD) par rapport au développement pur. Équilibrage difficile entre développement fonctionnel et exigences d'industrialisation.",
        },
        steps:
          'Phase de conception (1 semaine) :\n' +
          '- Analyse des user stories fournies : inscription/connexion, création de projets, invitation de membres, gestion des rôles (Admin/Membre/Observateur), CRUD tâches, tableau de bord, notifications email, historique des modifications\n' +
          '- Identification des entités clés : User, Project, Task, ProjectMember (table intermédiaire avec rôle), Notification, TaskHistory\n' +
          '- Conception du schéma de base de données relationnelle PostgreSQL : relations User ↔ Project (ManyToMany via ProjectMember), Project ↔ Task (OneToMany), Task ↔ User assigné (ManyToOne)\n' +
          '- Rédaction du script SQL de création de structure et insertion de données de test\n' +
          '\n' +
          'Phase de développement backend (2 semaines) :\n' +
          '- Technologies : Spring Boot, Spring Data JPA, PostgreSQL\n' +
          '- Architecture en couches : Controllers (endpoints REST), Services (logique métier), Repositories (accès BDD)\n' +
          '- Entités JPA avec annotations (@Entity, @ManyToMany, @OneToMany, @ManyToOne)\n' +
          '- Endpoints REST développés : authentification (inscription, login basique sans JWT), CRUD projets, invitation de membres avec attribution de rôle, CRUD tâches (création, assignation, mise à jour, visualisation unitaire et par statut), tableau de bord par statut de tâche\n' +
          '- Fonctionnalités avancées : notifications email (simulées ou via JavaMailSender), historique des modifications de tâches\n' +
          "- Note : Spring Security non implémenté (non exigé dans l'énoncé académique, authentification basique suffisante)\n" +
          '\n' +
          'Phase de développement frontend (1,5 semaine) :\n' +
          '- Technologies : Angular, appels HTTP avec RxJS, design laissé à mon appréciation\n' +
          "- Pages développées : inscription/connexion, dashboard liste des projets, création de projet, détail d'un projet (liste membres, tableau de bord des tâches par statut), création/édition de tâches, assignation de tâches à des membres\n" +
          '- Communication avec API REST Spring Boot (gestion CORS configurée côté backend)\n' +
          '\n' +
          'Phase de tests (3 jours) :\n' +
          "- Tests backend : JUnit 5 + Mockito pour tests unitaires des services, Spring Boot Test pour tests d'intégration des controllers avec MockMvc\n" +
          '- Tests frontend : Jasmine + Karma pour tests unitaires des composants et services Angular\n' +
          '- Objectif académique : atteindre au minimum 60% de couverture de code (instructions et branches)\n' +
          '- Génération des rapports de couverture : JaCoCo pour backend, Karma/Istanbul pour frontend\n' +
          '\n' +
          "Phase d'industrialisation (1 semaine) :\n" +
          '- Dockerisation :\n' +
          '  - Dockerfile backend : base image openjdk, copie du JAR Spring Boot, exposition du port 8080\n' +
          '  - Dockerfile frontend : multi-stage build (node pour `ng build`, nginx pour servir les fichiers statiques)\n' +
          '  - Tests locaux des images Docker, vérification du fonctionnement du front + back + PostgreSQL\n' +
          '- Pipeline CI/CD avec GitHub Actions :\n' +
          '  - Déclenchement : à chaque push sur branche `main`\n' +
          '  - Étapes : checkout du code, installation des dépendances, build frontend et backend, exécution des tests (frontend + backend), génération des rapports de couverture, build des images Docker, push des images sur Docker Hub\n' +
          "- Documentation : rédaction du README.md avec procédure de déploiement (comment lancer l'application avec Docker, comment utiliser les images Docker Hub)\n" +
          '\n' +
          'Livrables finaux remis :\n' +
          '- Repository GitHub avec code source complet\n' +
          '- Schéma de base de données (format image ou diagramme)\n' +
          '- Script SQL de génération de structure et données de test\n' +
          '- Dockerfiles (backend + frontend)\n' +
          '- Fichier de configuration GitHub Actions (.github/workflows/ci-cd.yml)\n' +
          '- Rapports de couverture de tests (backend + frontend)\n' +
          '- README.md avec documentation du déploiement',
        actors:
          'Projet académique réalisé intégralement seul. Aucun accompagnement technique, aucune équipe. Recherche de solutions via documentation officielle (Spring Boot, Angular, Docker, GitHub Actions), Stack Overflow, tutoriels, et expérimentation personnelle.\n' +
          '\n' +
          'Évaluateurs ISCOD (Utilisateurs finaux indirects) :\n' +
          "Le projet a été évalué selon une grille stricte de compétences. Les évaluateurs ont vérifié la présence de tous les livrables attendus (schéma BDD, Dockerfiles, pipeline CI/CD, rapports de tests, README), la qualité du code (architecture, respect des guidelines), et l'atteinte des objectifs de couverture de tests (60% minimum).\n" +
          '\n' +
          'Contraintes imposées (Product Owner et Tech Lead fictifs) :\n' +
          'L\'énoncé académique incluait un scénario avec un Product Owner "Nicolas" (fournissant les user stories) et une Tech Lead "Mariana" (fournissant les guidelines techniques). En réalité, ces contraintes étaient pré-définies dans l\'énoncé, simulant un contexte professionnel où on reçoit un cahier des charges fonctionnel et technique à respecter.',
        results: {
          personal:
            'Compétences techniques acquises :\n' +
            '- Première expérience complète de développement full-stack (Angular + Spring Boot + PostgreSQL)\n' +
            "- Découverte de l'industrialisation logicielle : Docker (Dockerfiles, images, conteneurs), CI/CD avec GitHub Actions (pipeline automatisée)\n" +
            "- Amélioration de mes compétences en tests automatisés : tests unitaires (JUnit, Jasmine), tests d'intégration, mesure de couverture de code\n" +
            '- Compréhension du cycle complet de développement moderne : conception → développement → tests → industrialisation → déploiement\n' +
            '\n' +
            'Soft skills développés :\n' +
            "- Autonomie totale sur un projet académique obligatoire (pas d'équipe, pas de mentor)\n" +
            '- Rigueur dans le respect des contraintes académiques (livrables précis, couverture de tests minimum, guidelines techniques)\n' +
            "- Gestion du temps entre développement fonctionnel et exigences d'industrialisation (équilibrage nécessaire)\n" +
            "- Capacité à documenter un processus de déploiement pour d'autres développeurs (README structuré)\n" +
            '\n' +
            'Fierté mesurée :\n' +
            '- Validation des 3 compétences académiques attendues (C.10, C.12, C.13)\n' +
            '- Projet complet et fonctionnel avec tous les livrables remis (aucun oubli)\n' +
            '- Pipeline CI/CD opérationnelle (automatisation des tests et déploiement)\n' +
            '- Première expérience réussie avec Docker et GitHub Actions',
          company: 'Projet académique',
        },
        future: {
          immediate:
            'État à la fin du projet (après 1 mois) :\n' +
            '- Tous les livrables académiques remis : repository Git, schéma BDD, scripts SQL, Dockerfiles, pipeline GitHub Actions, rapports de couverture, README\n' +
            '- Application fonctionnelle déployable via Docker\n' +
            '- Validation des 3 compétences académiques (C.10, C.12, C.13)\n' +
            "- Projet archivé après évaluation (contexte académique, pas d'évolution prévue)\n" +
            '\n' +
            'Feedback académique :\n' +
            '- Compétences validées, projet conforme aux attentes\n' +
            '- Points forts relevés : architecture claire, tests bien écrits, CI/CD opérationnelle, documentation complète\n' +
            "- Points d'amélioration potentiels : design UI basique, fonctionnalités simples, pas de sécurité avancée (mais non exigée)",
          midterm:
            'Évolutions non prévues :\n' +
            "Le projet était un projet académique ponctuel, pas destiné à évoluer après évaluation. Contrairement à mes projets d'alternance (PeakOp, PYSIM Web), MPMT ne sera pas maintenu ou déployé en production.\n" +
            '\n' +
            'Apprentissages réutilisés :\n' +
            "Les compétences acquises sur ce projet (Docker, GitHub Actions, tests automatisés) ont été directement réutilisées sur mes projets suivants, notamment mon portfolio Angular 17 où j'ai mis en place un déploiement automatisé sur Vercel.\n" +
            '\n' +
            'Contexte réaliste :\n' +
            "En entreprise, tous les projets ne deviennent pas des produits. Les projets académiques servent avant tout à apprendre et à valider des compétences. MPMT a rempli cet objectif : j'ai découvert l'industrialisation logicielle (Docker, CI/CD) que je n'avais pas vraiment pratiquée en alternance, et ces compétences me servent maintenant professionnellement.",
          today:
            'État actuel du projet :\n' +
            '- Projet archivé après validation académique (contexte ponctuel)\n' +
            '- Repository GitHub conservé comme démonstration de compétences (Docker, CI/CD, tests)\n' +
            '- Aucune maintenance prévue (projet académique non destiné à la production)\n' +
            '\n' +
            'Bilan personnel :\n' +
            "- Validation réussie du bloc de compétences ISCOD, contribution à l'obtention de mon titre d'Expert en Ingénierie du Logiciel\n" +
            "- Découverte de l'industrialisation logicielle (Docker, CI/CD) qui m'a beaucoup apporté pour mes projets suivants\n" +
            '- Compréhension du cycle complet de développement moderne, de la conception au déploiement automatisé\n' +
            '- Projet simple mais formateur, qui a rempli son objectif académique\n' +
            '\n' +
            'Utilité post-formation :\n' +
            'Le projet sert de démonstration de compétences sur mon portfolio et GitHub : il montre concrètement ma maîtrise de Docker, GitHub Actions, tests automatisés, et développement full-stack Angular + Spring Boot.',
        },
        critique:
          'Les projets académiques ont une valeur pédagogique réelle :\n' +
          'Même si MPMT était moins motivant que mes projets professionnels, il m\'a permis de découvrir Docker et CI/CD que je n\'avais pas pratiqués en alternance. Ces compétences me servent maintenant sur tous mes projets (y compris mon portfolio). Leçon : ne pas négliger les projets académiques "obligatoires", ils comblent souvent des lacunes techniques.\n' +
          '\n' +
          "L'industrialisation est aussi importante que le développement :\n" +
          "Avant MPMT, je me concentrais surtout sur le code fonctionnel. Ce projet m'a fait comprendre l'importance de l'industrialisation : tests automatisés (non-régression), Docker (déploiement facile), CI/CD (livraison continue). En entreprise, un code qui fonctionne mais qui n'est pas testé et déployable automatiquement a peu de valeur.\n" +
          '\n' +
          'Respecter des contraintes strictes développe la rigueur :\n' +
          "L'énoncé ISCOD avec ses livrables précis m'a obligé à être ultra-rigoureux (ne rien oublier, respecter les exigences de couverture de tests, documenter proprement). Cette rigueur imposée, bien que contraignante, m'a fait progresser sur l'organisation et l'attention au détail. Compétence utile en contexte professionnel où on travaille souvent avec des cahiers des charges stricts.",
      },
    },
  ];

  // Filtres par type
  proProjects = computed(() => this.projects.filter((p) => p.type === 'pro'));
  persoProjects = computed(() =>
    this.projects.filter((p) => p.type === 'perso'),
  );
  schoolProjects = computed(() =>
    this.projects.filter((p) => p.type === 'school'),
  );

  // Modale
  showModal = signal(false);
  modalProject = signal<Project | null>(null);
  openModal(p: Project) {
    this.modalProject.set(p);
    this.showModal.set(true);
  }
  closeModal() {
    this.showModal.set(false);
    this.modalProject.set(null);
  }

  @HostListener('document:keydown.escape') onEsc() {
    if (this.showModal()) this.closeModal();
  }

  // Article via :slug
  slug = signal<string | null>(null);
  articleProject = computed(() =>
    this.projects.find((p) => p.slug === (this.slug() ?? '')),
  );

  constructor() {
    this.route.paramMap.subscribe((p: ParamMap) =>
      this.slug.set(p.get('slug')),
    );
  }

  // trackBy
  trackById = (_: number, p: Project) => p.id;

  // Navigation
  goToList() {
    this.router.navigate(['/projects']);
  }
}
