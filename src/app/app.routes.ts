import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { AboutComponent } from './features/about/about.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { SkillsComponent } from './features/skills/skills.component';
import { ContactComponent } from './features/contact/contact.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Accueil - Portfolio'
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'À propos - Portfolio'
  },
  {
    path: 'projects',
    component: ProjectsComponent,
    title: 'Projets - Portfolio'
  },
  {
    path: 'projects/:slug',
    component: ProjectsComponent
  },
  {
    path: 'skills',
    component: SkillsComponent,
    title: 'Compétences - Portfolio'
  },
  {
    path: 'skills/:slug',
    component: SkillsComponent,
    title: 'Compétence - Portfolio'
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact - Portfolio'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
