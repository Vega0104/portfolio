import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  category: 'professional' | 'personal' | 'academic';
  image?: string;
  icon: string;
  liveUrl?: string;
  githubUrl?: string;
  impact?: string;
  challenges?: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {

  activeFilter: string = 'all';
  selectedProject: Project | null = null;

  // Données des projets - Tes vrais projets chez GE Healthcare
  projects: Project[] = [
    {
      id: 1,
      title: 'Dashboard Log Système Imagerie Médicale',
      description: 'Tableau de bord centralisé pour le monitoring en temps réel des systèmes d\'imagerie médicale. Gestion des logs, alertes automatisées et visualisation des performances des équipements IQ.',
      technologies: ['Angular', 'TypeScript', 'RxJS', 'D3.js', 'WebSocket', 'Spring Boot'],
      category: 'professional',
      icon: '📊',
      impact: 'Réduction de 50% du temps de diagnostic des pannes',
      challenges: [
        'Traitement en temps réel de milliers de logs par minute',
        'Interface responsive adaptée aux écrans médicaux',
        'Alertes critiques avec notification push',
        'Intégration avec multiples systèmes GE Healthcare',
        'Conformité aux normes de sécurité médicale'
      ]
    },
    {
      id: 2,
      title: 'Application Tablette Contraste Temps Réel',
      description: 'Application tactile Angular pour tablettes utilisée directement par les médecins pendant les interventions. Contrôle en temps réel du contraste et des paramètres d\'imagerie avec interface optimisée pour l\'environnement chirurgical.',
      technologies: ['Angular', 'TypeScript', 'PWA', 'WebSocket', 'Angular Material', 'RxJS'],
      category: 'professional',
      icon: '🏥',
      impact: 'Utilisée quotidiennement par 50+ médecins en intervention',
      challenges: [
        'Interface tactile optimisée pour gants médicaux stériles',
        'Latence ultra-faible pour contrôle temps réel',
        'Résistance aux conditions d\'environnement chirurgical',
        'Synchronisation parfaite avec équipements d\'imagerie',
        'Interface intuitive utilisable sous stress'
      ]
    },
    {
      id: 3,
      title: 'Viewer Nouvelle Chaîne Image',
      description: 'Développement d\'un viewer d\'images médicales nouvelle génération pour la visualisation et l\'analyse d\'examens radiologiques. Interface moderne avec outils d\'annotation avancés et optimisations de performance.',
      technologies: ['Angular', 'TypeScript', 'Canvas API', 'WebGL', 'DICOM', 'RxJS'],
      category: 'professional',
      icon: '🖼️',
      impact: 'Amélioration de 40% de la vitesse de lecture des examens',
      challenges: [
        'Rendu haute performance d\'images DICOM volumineuses',
        'Outils d\'annotation médicale précis au pixel',
        'Zoom et navigation fluides sur images multi-gigapixels',
        'Compatibilité avec standards DICOM internationaux',
        'Interface ergonomique pour radiologues'
      ]
    },
    {
      id: 4,
      title: 'Application de Gestion de Projet',
      description: 'Plateforme de gestion de projets internes pour l\'équipe IQ de GE Healthcare. Suivi des sprints, gestion des tâches, reporting automatisé et tableaux de bord pour le management.',
      technologies: ['Angular', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Chart.js', 'JWT'],
      category: 'professional',
      icon: '📋',
      impact: 'Gain de productivité de 35% sur la gestion d\'équipe',
      challenges: [
        'Intégration avec outils existants (Jira, Confluence)',
        'Tableaux de bord personnalisables par rôle',
        'Notifications intelligentes et non-intrusives',
        'Reporting automatisé pour le management',
        'Workflow agile adapté au contexte médical'
      ]
    }
  ];

  filteredProjects: Project[] = [];

  ngOnInit(): void {
    this.filterProjects('all');
  }

  filterProjects(category: string): void {
    this.activeFilter = category;

    if (category === 'all') {
      this.filteredProjects = this.projects;
    } else if (category === 'professional') {
      this.filteredProjects = this.projects; // Tous tes projets sont professionnels
    } else if (category === 'dashboards') {
      this.filteredProjects = this.projects.filter(project =>
        project.title.toLowerCase().includes('dashboard') ||
        project.title.toLowerCase().includes('gestion')
      );
    } else if (category === 'medical') {
      this.filteredProjects = this.projects.filter(project =>
        project.title.toLowerCase().includes('image') ||
        project.title.toLowerCase().includes('tablette') ||
        project.title.toLowerCase().includes('viewer')
      );
    } else {
      this.filteredProjects = this.projects.filter(project => project.category === category);
    }
  }

  getCategoryClass(category: string): string {
    const classes = {
      'professional': 'bg-green-500 text-white',
      'personal': 'bg-blue-500 text-white',
      'academic': 'bg-purple-500 text-white'
    };
    return classes[category as keyof typeof classes];
  }

  getCategoryLabel(category: string): string {
    const labels = {
      'professional': 'Pro',
      'personal': 'Perso',
      'academic': 'École'
    };
    return labels[category as keyof typeof labels];
  }

  openProjectDetails(project: Project): void {
    this.selectedProject = project;
    document.body.style.overflow = 'hidden'; // Empêche le scroll
  }

  closeProjectDetails(): void {
    this.selectedProject = null;
    document.body.style.overflow = 'auto'; // Restaure le scroll
  }

  downloadCV(event: Event): void {
    event.preventDefault();
    window.open('assets/cv/CV-Gael-El-Mokhtari.pdf', '_blank');
  }


}
