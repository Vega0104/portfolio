import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

interface ExperienceModal {
  title: string;
  company: string;
  period: string;
  status: string;
  responsibilities: string[];
  missions: string[];
  achievements?: { title: string; link?: string }[];
  skills: string[];
}

interface EducationModal {
  degree: string;
  school: string;
  period: string;
  periodDetail: string;
  logo: string;
  websiteUrl: string;
  description: string;
  pedagogyVision: string;
  highlights?: string[];
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent {
  constructor(private router: Router) {}

  profilePhoto: string = 'assets/img/profile.jpg';
  displayedName: string = 'Gaël El Mokhtari';
  isTyping = false;

  showModal = false;
  showEducationModal = false;
  selectedExperience: ExperienceModal | null = null;
  selectedEducation: EducationModal | null = null;

  experiences: { [key: string]: ExperienceModal } = {
    ge: {
      title: 'Développeur Full Stack',
      company: 'General Electric Healthcare',
      period: "2023 - Aujourd'hui",
      status: 'Alternance - Équipe Qualité Image - Buc (78)',
      responsibilities: [
        "Développement d'applications tablettes pour interventions médicales",
        'Architecture et conception de solutions Angular/TypeScript',
        'Collaboration avec les équipes médicales et qualité image',
        'Maintenance et évolution des applications existantes',
      ],
      missions: [
        "Création d'interfaces utilisateur performantes et intuitives",
        "Intégration avec les systèmes d'imagerie médicale",
        'Optimisation des performances pour usage terrain',
        'Tests et validation avec les utilisateurs finaux',
      ],
      achievements: [
        {
          title: 'Application tablette',
          link: 'interventions-app',
        },
        {
          title: 'Dashboard de monitoring',
          link: 'iq-dashboard',
        },
        {
          title: 'Viewer images médicales',
          link: 'iq-dashboard',
        },
      ],
      skills: [
        'Angular 17+',
        'TypeScript',
        'HTML/CSS',
        'REST API',
        'Gitlab',
        'Agile/Scrum',
        'Tests unitaires',
      ],
    },
    agencies: {
      title: 'Développeur Web',
      company: 'ABC Conception & JALYA Studio',
      period: '2022 & 2023',
      status: 'Stages - Télétravail',
      responsibilities: [
        'Développement de sites web pour clients variés',
        'Intégration de maquettes et designs',
        'Maintenance et corrections de bugs',
        'Communication avec les clients',
      ],
      missions: [
        'Création de sites vitrine et e-commerce',
        'Développement de fonctionnalités personnalisées',
        'Optimisation SEO et performances',
        'Responsive design et accessibilité',
      ],
      achievements: [
        { title: 'Site e-commerce pour ABC Conception', link: 'abc-shop' },
        {
          title: 'Portfolio créatif pour JALYA Studio',
          link: 'jalya-portfolio',
        },
        { title: 'Refonte de sites clients' }, // sans slug -> /projects
      ],
      skills: [
        'HTML/CSS',
        'JavaScript',
        'PHP',
        'WordPress',
        'Figma',
        'Git',
        'SEO',
        'Responsive Design',
      ],
    },
  };

  education: { [key: string]: EducationModal } = {
    iscod: {
      degree: 'Mastère Expert en Ingénierie Web',
      school: 'ISCOD',
      period: '2023 - 2025',
      periodDetail: 'Septembre 2023 - Septembre 2025',
      logo: 'assets/logo/iscod.jpg',
      websiteUrl: 'https://www.iscod.fr',
      description:
        "L'ISCOD est une école supérieure spécialisée dans le digital et l'alternance. Elle propose des formations 100% en ligne avec un accompagnement personnalisé, permettant de concilier formation théorique de qualité et expérience professionnelle concrète.",
      pedagogyVision:
        "Ce qui m'a particulièrement marqué chez ISCOD, c'est l'approche pragmatique et orientée projet. La pédagogogie met l'accent sur l'autonomie et la montée en compétences rapide, parfaitement adaptée au rythme de l'alternance. Les cours sont dispensés par des professionnels en activité, garantissant une formation en phase avec les réalités du marché.",
      highlights: [
        'Architecture logicielle avancée',
        'Méthodologies Agile/Scrum',
        'DevOps et CI/CD',
        'Management de projet technique',
        'Formation 100% en ligne',
      ],
    },
    hetic: {
      degree: 'Bachelor Développeur Web & Mobile',
      school: 'HETIC',
      period: '2020 - 2023',
      periodDetail: 'Septembre 2020 - Juillet 2023',
      logo: 'assets/logo/hetic.png',
      websiteUrl: 'https://www.hetic.net',
      description:
        "HETIC (Hautes Études des Technologies de l'Information et de la Communication) est une grande école du numérique fondée en 1998. Reconnue pour son excellence en développement web, design et marketing digital, elle forme les futurs experts du digital à travers une pédagogie par projets innovante.",
      pedagogyVision:
        "HETIC m'a offert des fondations solides grâce à une pédagogie exigeante mêlant technique et créativité. L'apprentissage par projets concrets, souvent en équipe pluridisciplinaire avec des designers et des marketeurs, m'a appris l'importance de la collaboration et de la vision produit. C'est ici que ma passion pour le code propre et les bonnes pratiques est née.",
      highlights: [
        'JavaScript/TypeScript avancé',
        'Frameworks modernes (Angular, React)',
        'Backend avec Java/Spring',
        'Gestion de projets en équipe',
        'Culture startup et innovation',
      ],
    },
  };

  openModal(experienceKey: string): void {
    this.selectedExperience = this.experiences[experienceKey];
    this.showModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedExperience = null;
    document.body.style.overflow = 'auto';
  }

  openEducationModal(educationKey: string): void {
    this.selectedEducation = this.education[educationKey];
    this.showEducationModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeEducationModal(): void {
    this.showEducationModal = false;
    this.selectedEducation = null;
    document.body.style.overflow = 'auto';
  }

  goToProjects(slug?: string | null): void {
    this.closeModal();
    if (slug && slug.trim().length > 0) {
      this.router.navigate(['/projects', slug]);
    } else {
      this.router.navigate(['/projects']);
    }
  }

  goToSkills(skill?: string | null): void {
    this.closeModal();
    if (skill && skill.trim().length > 0) {
      this.router.navigate(['/skills', this.slugify(skill)]);
    } else {
      this.router.navigate(['/skills']);
    }
  }

  private slugify(input: string): string {
    return input
      .toLowerCase()
      .normalize('NFD') // sépare lettres/accents
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}
