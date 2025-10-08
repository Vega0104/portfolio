import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import emailjs from 'emailjs-com';

interface FAQ {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit {
  
  contactForm!: FormGroup;
  isSubmitting = false;
  showSuccessMessage = false;
  showErrorMessage = false;

  // Configuration EmailJS - À personnaliser avec tes clés
  private emailJSConfig = {
    serviceID: 'YOUR_SERVICE_ID', // À remplacer
    templateID: 'YOUR_TEMPLATE_ID', // À remplacer
    userID: 'YOUR_USER_ID' // À remplacer
  };

  faqs: FAQ[] = [
    {
      question: 'Quels sont vos tarifs pour une mission freelance ?',
      answer: 'Mes tarifs varient selon la complexité du projet, les technologies utilisées et la durée. Pour une application Angular, comptez entre 400€ et 600€ par jour. Je fournis toujours un devis détaillé après analyse de vos besoins.',
      isOpen: false
    },
    {
      question: 'Combien de temps faut-il pour développer une application ?',
      answer: 'Cela dépend de la complexité ! Une landing page : 1-2 semaines. Une application simple : 1-2 mois. Une app complexe : 3-6 mois. Je fournis un planning détaillé dès le début du projet.',
      isOpen: false
    },
    {
      question: 'Travaillez-vous en remote ou sur site ?',
      answer: 'Je suis flexible ! Je peux travailler 100% remote, en hybride ou sur site selon vos préférences. Basé en région parisienne, je peux me déplacer facilement en Île-de-France.',
      isOpen: false
    },
    {
      question: 'Quelles technologies maîtrisez-vous le mieux ?',
      answer: 'Mon expertise principale : Angular/TypeScript pour le frontend, Java/Spring Boot pour le backend. Je maîtrise aussi React, Node.js, et j\'apprends actuellement le DevOps (Docker, CI/CD).',
      isOpen: false
    },
    {
      question: 'Proposez-vous de la maintenance après livraison ?',
      answer: 'Absolument ! Je propose toujours une période de garantie et des contrats de maintenance. Un code bien écrit facilite les évolutions futures, c\'est ma philosophie.',
      isOpen: false
    },
    {
      question: 'Êtes-vous disponible pour un poste en CDI ?',
      answer: 'Oui, je suis ouvert aux opportunités CDI, surtout dans des entreprises innovantes où je peux avoir un impact technique significatif. N\'hésitez pas à présenter votre projet !',
      isOpen: false
    }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
    this.initializeEmailJS();
  }

  private initializeForm(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      company: [''],
      projectType: ['', Validators.required],
      budget: [''],
      message: ['', [Validators.required, Validators.minLength(10)]],
      timeline: ['']
    });
  }

  private initializeEmailJS(): void {
    // Initialisation d'EmailJS
    emailjs.init(this.emailJSConfig.userID);
  }

  async onSubmit(): Promise<void> {
    if (this.contactForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      this.showSuccessMessage = false;
      this.showErrorMessage = false;

      try {
        // Préparation des données pour EmailJS
        const templateParams = {
          from_name: this.contactForm.value.name,
          from_email: this.contactForm.value.email,
          company: this.contactForm.value.company || 'Non spécifiée',
          project_type: this.contactForm.value.projectType,
          budget: this.contactForm.value.budget || 'Non spécifié',
          message: this.contactForm.value.message,
          timeline: this.contactForm.value.timeline || 'Non spécifiée',
          to_name: 'Gaël', // Ton nom
        };

        // Envoi via EmailJS
        await emailjs.send(
          this.emailJSConfig.serviceID,
          this.emailJSConfig.templateID,
          templateParams
        );

        // Succès
        this.showSuccessMessage = true;
        this.contactForm.reset();
        
        // Analytics/tracking (optionnel)
        this.trackFormSubmission('success');

      } catch (error) {
        console.error('Erreur lors de l\'envoi:', error);
        this.showErrorMessage = true;
        this.trackFormSubmission('error');
      } finally {
        this.isSubmitting = false;
        
        // Auto-hide messages après 5 secondes
        setTimeout(() => {
          this.showSuccessMessage = false;
          this.showErrorMessage = false;
        }, 5000);
      }
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
    }
  }

  toggleFaq(faq: FAQ): void {
    faq.isOpen = !faq.isOpen;
  }

  private trackFormSubmission(status: 'success' | 'error'): void {
    // Ici tu peux ajouter du tracking (Google Analytics, etc.)
    console.log(`Form submission: ${status}`);
  }

  // Getters pour faciliter l'accès aux contrôles du formulaire
  get name() { return this.contactForm.get('name'); }
  get email() { return this.contactForm.get('email'); }
  get projectType() { return this.contactForm.get('projectType'); }
  get message() { return this.contactForm.get('message'); }
}