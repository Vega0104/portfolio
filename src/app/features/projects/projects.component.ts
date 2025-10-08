import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, ParamMap, Router, RouterModule } from '@angular/router';

type ProjectType = 'pro' | 'perso' | 'school';

interface ProjectArticle {
  presentation: string; // Présentation/Définition du projet
  context: {
    objectives: string; // Objectifs
    context: string; // Contexte
    stakes: string; // Enjeux
    risks: string; // Risques
  };
  steps: string; // Étapes - Ce que j'ai fait
  actors: string; // Acteurs - Interactions
  results: {
    personal: string; // Résultats pour moi
    company: string; // Résultats pour l'entreprise
  };
  future: {
    immediate: string; // Futur immédiat
    midterm: string; // À distance
    today: string; // Aujourd'hui
  };
  critique: string; // Regard critique
}

interface Project {
  id: string;
  slug: string;
  title: string;
  image?: string; // Screenshot du projet (optionnel)
  icon?: string; // Emoji ou icône
  tags: string[]; // Technologies utilisées
  type: ProjectType; // Pro, Perso, École
  date: string; // Période du projet
  duration: string; // Durée du projet
  colorClass: string; // Couleur du titre
  short: string; // Description courte pour la card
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
      image: 'assets/projects/peakop.png', // Optionnel
      tags: ['Angular', 'Material UI', 'TypeScript', 'Imagerie médicale'],
      type: 'pro',
      date: '2023 - 2025',
      duration: '2 ans',
      colorClass: 'text-cyan-400',
      short: 'Application tablette pour contrôler les systèmes d\'imagerie médicale en cardiologie.',
      article: {
        presentation: 'TODO - À remplir',
        context: {
          objectives: 'TODO - À remplir',
          context: 'TODO - À remplir',
          stakes: 'TODO - À remplir',
          risks: 'TODO - À remplir'
        },
        steps: 'TODO - À remplir',
        actors: 'TODO - À remplir',
        results: {
          personal: 'TODO - À remplir',
          company: 'TODO - À remplir'
        },
        future: {
          immediate: 'TODO - À remplir',
          midterm: 'TODO - À remplir',
          today: 'TODO - À remplir'
        },
        critique: 'TODO - À remplir'
      }
    },
    {
      id: 'visionneuse',
      slug: 'visionneuse',
      title: 'Visionneuse d\'imagerie médicale',
      icon: '👁️',
      tags: ['Angular', 'Tailwind CSS', 'DICOM', 'Dark mode'],
      type: 'pro',
      date: '2024',
      duration: '6 mois',
      colorClass: 'text-purple-400',
      short: 'Application de visualisation d\'images médicales avec dark mode pour radiologues.',
      article: {
        presentation: 'TODO - À remplir',
        context: {
          objectives: 'TODO - À remplir',
          context: 'TODO - À remplir',
          stakes: 'TODO - À remplir',
          risks: 'TODO - À remplir'
        },
        steps: 'TODO - À remplir',
        actors: 'TODO - À remplir',
        results: {
          personal: 'TODO - À remplir',
          company: 'TODO - À remplir'
        },
        future: {
          immediate: 'TODO - À remplir',
          midterm: 'TODO - À remplir',
          today: 'TODO - À remplir'
        },
        critique: 'TODO - À remplir'
      }
    },
    {
      id: 'dashboard',
      slug: 'dashboard',
      title: 'Dashboard Analytique',
      icon: '📊',
      tags: ['Angular', 'Google Charts', 'Flask', 'PostgreSQL'],
      type: 'pro',
      date: '2024',
      duration: '4 mois',
      colorClass: 'text-blue-400',
      short: 'Dashboard pour visualiser les données de la base installée de systèmes d\'imagerie.',
      article: {
        presentation: 'TODO - À remplir',
        context: {
          objectives: 'TODO - À remplir',
          context: 'TODO - À remplir',
          stakes: 'TODO - À remplir',
          risks: 'TODO - À remplir'
        },
        steps: 'TODO - À remplir',
        actors: 'TODO - À remplir',
        results: {
          personal: 'TODO - À remplir',
          company: 'TODO - À remplir'
        },
        future: {
          immediate: 'TODO - À remplir',
          midterm: 'TODO - À remplir',
          today: 'TODO - À remplir'
        },
        critique: 'TODO - À remplir'
      }
    },
    {
      id: 'portfolio',
      slug: 'portfolio',
      title: 'Portfolio Angular 17',
      icon: '💼',
      tags: ['Angular 17', 'Tailwind CSS', 'Standalone', 'Signals'],
      type: 'perso',
      date: '2025',
      duration: '1 mois',
      colorClass: 'text-green-400',
      short: 'Portfolio moderne pour présenter mes compétences et projets.',
      article: {
        presentation: 'TODO - À remplir',
        context: {
          objectives: 'TODO - À remplir',
          context: 'TODO - À remplir',
          stakes: 'TODO - À remplir',
          risks: 'TODO - À remplir'
        },
        steps: 'TODO - À remplir',
        actors: 'TODO - À remplir',
        results: {
          personal: 'TODO - À remplir',
          company: 'TODO - À remplir'
        },
        future: {
          immediate: 'TODO - À remplir',
          midterm: 'TODO - À remplir',
          today: 'TODO - À remplir'
        },
        critique: 'TODO - À remplir'
      }
    },
    {
      id: 'mpmt',
      slug: 'mpmt',
      title: 'MPMT - Gestion de Projet',
      icon: '📋',
      tags: ['Angular', 'TypeScript', 'Gestion de projet', 'CRUD'],
      type: 'perso',
      date: '2024',
      duration: '3 mois',
      colorClass: 'text-amber-400',
      short: 'Application de gestion de projet développée en contexte personnel.',
      article: {
        presentation: 'TODO - À remplir',
        context: {
          objectives: 'TODO - À remplir',
          context: 'TODO - À remplir',
          stakes: 'TODO - À remplir',
          risks: 'TODO - À remplir'
        },
        steps: 'TODO - À remplir',
        actors: 'TODO - À remplir',
        results: {
          personal: 'TODO - À remplir',
          company: 'TODO - À remplir'
        },
        future: {
          immediate: 'TODO - À remplir',
          midterm: 'TODO - À remplir',
          today: 'TODO - À remplir'
        },
        critique: 'TODO - À remplir'
      }
    }
  ];

  // Filtres par type
  proProjects = computed(() => this.projects.filter(p => p.type === 'pro'));
  persoProjects = computed(() => this.projects.filter(p => p.type === 'perso'));
  schoolProjects = computed(() => this.projects.filter(p => p.type === 'school'));

  // Modale
  showModal = signal(false);
  modalProject = signal<Project | null>(null);
  openModal(p: Project) { this.modalProject.set(p); this.showModal.set(true); }
  closeModal() { this.showModal.set(false); this.modalProject.set(null); }

  @HostListener('document:keydown.escape') onEsc() { if (this.showModal()) this.closeModal(); }

  // Article via :slug
  slug = signal<string | null>(null);
  articleProject = computed(() => this.projects.find(p => p.slug === (this.slug() ?? '')));

  constructor() {
    this.route.paramMap.subscribe((p: ParamMap) => this.slug.set(p.get('slug')));
  }

  // trackBy
  trackById = (_: number, p: Project) => p.id;

  // Navigation
  goToList() { this.router.navigate(['/projects']); }
}
