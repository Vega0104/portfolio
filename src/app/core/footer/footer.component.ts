import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Technology {
  name: string;
  icon: string;
  gradient: string;
}

interface Interest {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  
  currentYear = new Date().getFullYear();
  portfolioVersion = '2.1.0';
  easterEggClicks = 0;
  showEasterEgg = false;

  // Technologies principales
  technologies: Technology[] = [
    {
      name: 'Angular',
      icon: '🅰️',
      gradient: 'linear-gradient(45deg, #dd0031, #c3002f)'
    },
    {
      name: 'TypeScript',
      icon: '📘',
      gradient: 'linear-gradient(45deg, #3178c6, #235a97)'
    },
    {
      name: 'Java',
      icon: '☕',
      gradient: 'linear-gradient(45deg, #ed8b00, #5382a1)'
    },
    {
      name: 'Spring',
      icon: '🍃',
      gradient: 'linear-gradient(45deg, #6db33f, #4caf50)'
    },
    {
      name: 'Node.js',
      icon: '🟢',
      gradient: 'linear-gradient(45deg, #339933, #68a063)'
    },
    {
      name: 'PostgreSQL',
      icon: '🐘',
      gradient: 'linear-gradient(45deg, #336791, #1a4a6b)'
    },
    {
      name: 'Docker',
      icon: '🐳',
      gradient: 'linear-gradient(45deg, #2496ed, #1e7abd)'
    },
    {
      name: 'Git',
      icon: '🔀',
      gradient: 'linear-gradient(45deg, #f05032, #c73e1d)'
    }
  ];

  // Centres d'intérêt
  interests: Interest[] = [
    { name: 'JJB', icon: '🥋' },
    { name: 'Nutrition', icon: '🍎' },
    { name: 'Astronomie', icon: '🌟' },
    { name: 'Musique', icon: '🎵' },
    { name: 'Gaming', icon: '🎮' },
    { name: 'Cinéma', icon: '🎬' },
    { name: 'Animation', icon: '🎨' },
    { name: 'Café', icon: '☕' }
  ];

  triggerEasterEgg(): void {
    this.easterEggClicks++;
    
    if (this.easterEggClicks >= 3) {
      this.showEasterEgg = true;
      
      // Console messages amusants
      const messages = [
        '🎉 Félicitations ! Vous avez trouvé l\'easter egg !',
        '💻 Développé avec passion et beaucoup de café',
        '🚀 Angular 17 + TypeScript = ❤️',
        '🎯 Merci d\'avoir exploré mon portfolio !',
        '📧 N\'hésitez pas à me contacter pour vos projets !'
      ];
      
      messages.forEach((message, index) => {
        setTimeout(() => {
          console.log(`%c${message}`, 'color: #06b6d4; font-size: 14px; font-weight: bold;');
        }, index * 500);
      });

      // Cache l'easter egg après 3 secondes
      setTimeout(() => {
        this.showEasterEgg = false;
        this.easterEggClicks = 0;
      }, 3000);
    }
  }
}