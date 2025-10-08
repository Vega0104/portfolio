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
  id: string; slug: string; title: string; icon: string; colorClass: string;
  category: Category; level: number; short: string; article: Article;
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
    { label: 'PostgreSQL', link: '/skills/postgresql' },
    { label: 'd3.js', link: '/skills/d3js' },
    { label: 'Agile', link: '/skills/agile' },
    { label: 'Démonstration client', link: '/skills/demo-client' },
    { label: 'Atelier de conception', link: '/skills/atelier-conception' },
    { label: 'Atelier UX', link: '/skills/atelier-ux' },
  ];

  // Données
  skills: Skill[] = [
    {
      id: 'angular', slug: 'angular', title: 'Angular', icon: '🅰️',
      colorClass: 'text-red-400', category: 'technique', level: 4,
      short: 'Angular 17, standalone, routing, RxJS, Tailwind.',
      article: {
        definition: `Angular est un framework front... (contexte pro et actualité).`,
        proofs: [
          { title: 'Page Compétences', context: 'Portfolio Angular 17', action: 'Standalone + routing /skills/:slug + modale', result: 'Critères validés', link: '/skills/angular' },
        ],
        selfCritique: { mastery: '4/5, central', pace: 'Rapide via projets', hindsight: 'Structurer le routing tôt' },
        evolution: { roadmap: 'Perf + tests e2e', training: 'Docs Angular + Jest/Cypress' },
        realizations: [{ label: 'Article Angular', link: '/skills/angular' }],
      },
    },
    {
      id: 'flask', slug: 'flask', title: 'Flask', icon: '🧪',
      colorClass: 'text-blue-400', category: 'technique', level: 3,
      short: 'API REST, Jinja, Gunicorn.',
      article: {
        definition: `Flask pour prototyper rapidement des backends.`,
        proofs: [{ title: 'PoC imagerie', context: 'Prototype', action: 'Endpoints REST + templates', result: 'Boucle rapide' }],
        selfCritique: { mastery: '3/5', pace: 'Pragmatique', hindsight: 'Séparer API/templating' },
        evolution: { roadmap: 'Sécurité + tests', training: 'Pytest / FastAPI comparatif' },
        realizations: [{ label: 'PoC Flask' }],
      },
    },
    {
      id: 'gitlab', slug: 'gitlab', title: 'GitLab', icon: '🦊',
      colorClass: 'text-orange-400', category: 'technique', level: 4,
      short: 'CI/CD, MR, pipelines.',
      article: {
        definition: `GitLab pour versionning et CI/CD.`,
        proofs: [{ title: 'Pipelines CI', context: 'Projets Angular/Flask', action: 'Lint, tests, build, artefacts', result: 'Livraison fluide' }],
        selfCritique: { mastery: '4/5', pace: 'Continue', hindsight: 'Templates CI réutilisables' },
        evolution: { roadmap: 'Environnements + déploiements progressifs', training: 'SAST/DAST' },
        realizations: [{ label: 'CI Portfolio' }],
      },
    },
    {
      id: 'postgresql', slug: 'postgresql', title: 'PostgreSQL', icon: '🐘',
      colorClass: 'text-emerald-400', category: 'technique', level: 3,
      short: 'Modélisation, index, intégrité.',
      article: {
        definition: `PostgreSQL pour la donnée relationnelle.`,
        proofs: [{ title: 'Schémas & perfs', context: 'Logs/events', action: 'MCD→DDL + index', result: 'Temps de réponse stables' }],
        selfCritique: { mastery: '3/5', pace: 'Au fil des besoins', hindsight: 'EXPLAIN ANALYZE' },
        evolution: { roadmap: 'Partitionnement/sécurité', training: 'Docs officielles' },
        realizations: [{ label: 'Schémas métriques' }],
      },
    },
    {
      id: 'd3js', slug: 'd3js', title: 'd3.js (graphs)', icon: '📊',
      colorClass: 'text-purple-400', category: 'technique', level: 3,
      short: 'Scales, axes, transitions.',
      article: {
        definition: `d3.js pour visualisations SVG.`,
        proofs: [{ title: 'Séries temporelles', context: 'Dashboard interne', action: 'Scales/axes/zoom', result: 'Lecture plus rapide' }],
        selfCritique: { mastery: '3/5', pace: 'Par projets', hindsight: 'Isoler logique D3' },
        evolution: { roadmap: 'Composants réutilisables', training: 'Notebooks Observable' },
        realizations: [{ label: 'Courbes time-series' }],
      },
    },
    {
      id: 'agile', slug: 'agile', title: 'Agile (Scrum, rituals)', icon: '🏉',
      colorClass: 'text-cyan-400', category: 'non-technique', level: 4,
      short: 'Daily, planning, review/rétro.',
      article: {
        definition: `Livraison itérative à valeur.`,
        proofs: [{ title: 'Rituels', context: 'Dashboard/visionneuse', action: 'Participation + priorisation', result: 'Visibilité accrue' }],
        selfCritique: { mastery: '4/5', pace: 'Par la pratique', hindsight: 'Limiter WIP' },
        evolution: { roadmap: 'Facilitation ateliers', training: 'Scrum Guide' },
        realizations: [{ label: 'Démos sprint' }],
      },
    },
    {
      id: 'demo-client', slug: 'demo-client', title: 'Démonstration client', icon: '🎤',
      colorClass: 'text-pink-400', category: 'non-technique', level: 4,
      short: 'Présentations à des médecins.',
      article: {
        definition: `Rendre tangible la valeur produit.`,
        proofs: [{ title: 'Démo médecins', context: 'Visionneuse', action: 'Storyline + feedback', result: 'Buy-in + backlog clarifié' }],
        selfCritique: { mastery: '4/5', pace: 'Rapide', hindsight: 'Prévoir plan B' },
        evolution: { roadmap: 'Mesurer NPS/actions', training: 'Pitch/demo' },
        realizations: [{ label: 'Démos releases' }],
      },
    },
    {
      id: 'atelier-conception', slug: 'atelier-conception', title: 'Atelier de conception', icon: '🧩',
      colorClass: 'text-amber-400', category: 'non-technique', level: 4,
      short: 'Ciblage, recueil, cadrage.',
      article: {
        definition: `Aligner besoin, parcours, faisabilité.`,
        proofs: [{ title: 'Design sprint 3j', context: 'Feature critique', action: 'Wireframes + tests', result: '3 semaines gagnées' }],
        selfCritique: { mastery: '4/5', pace: 'Cas réels', hindsight: 'Décider vite des trade-offs' },
        evolution: { roadmap: 'Boîte à outils ateliers', training: 'Event Storming' },
        realizations: [{ label: 'Protos validés' }],
      },
    },
    {
      id: 'atelier-ux', slug: 'atelier-ux', title: 'Atelier UX', icon: '🎯',
      colorClass: 'text-green-400', category: 'non-technique', level: 3,
      short: 'Simplification d’écrans, tests.',
      article: {
        definition: `Alignement sur tâches cœur + a11y.`,
        proofs: [{ title: 'Refonte écran', context: 'Écran surchargé', action: 'Cartographie + A/B', result: '-60% éléments, -40% temps' }],
        selfCritique: { mastery: '3/5', pace: 'Progressif', hindsight: 'Toujours mesurer avant/après' },
        evolution: { roadmap: 'Design tokens + guidelines', training: 'Heuristiques de Nielsen' },
        realizations: [{ label: 'Écrans simplifiés' }],
      },
    },
  ];

  // Listes filtrées (pas d’arrow dans le template)
  techSkills = computed(() => this.skills.filter(s => s.category === 'technique'));
  nonTechSkills = computed(() => this.skills.filter(s => s.category === 'non-technique'));

  // Modale
  showModal = signal(false);
  modalSkill = signal<Skill | null>(null);
  openModal(s: Skill) { this.modalSkill.set(s); this.showModal.set(true); }
  closeModal() { this.showModal.set(false); this.modalSkill.set(null); }

  @HostListener('document:keydown.escape') onEsc() { if (this.showModal()) this.closeModal(); }

  // Article via :slug
  slug = signal<string | null>(null);
  articleSkill = computed(() => this.skills.find(s => s.slug === (this.slug() ?? '')));

  constructor() {
    this.route.paramMap.subscribe((p: ParamMap) => this.slug.set(p.get('slug')));
  }

  // trackBy
  trackById = (_: number, s: Skill) => s.id;
  trackByIndex = (i: number) => i;

  // Nav
  goToList() { this.router.navigate(['/skills']); }
}
