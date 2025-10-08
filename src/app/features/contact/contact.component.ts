import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import emailjs from '@emailjs/browser';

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

  private emailJSConfig = {
    publicKey: 'cPOhdOor8rIq4XQqp',
    serviceID: 'service_eaqb5gb',
    templateID: 'template_tqbupy7'
  };

  faqs: FAQ[] = [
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
      answer: 'Mon expertise principale : Angular/TypeScript pour le frontend, Python/Flask pour le backend. Je maîtrise aussi React, Node.js, et j\'apprends actuellement le DevOps (Docker, CI/CD).',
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
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  private initializeEmailJS(): void {
    emailjs.init(this.emailJSConfig.publicKey);
  }

  async onSubmit(): Promise<void> {
    if (this.contactForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      this.showSuccessMessage = false;
      this.showErrorMessage = false;

      try {
        // Génération de la date/heure
        const now = new Date();
        const formattedTime = now.toLocaleString('fr-FR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });

        const templateParams = {
          name: this.contactForm.value.name,
          time: formattedTime,
          message: this.contactForm.value.message
        };

        await emailjs.send(
          this.emailJSConfig.serviceID,
          this.emailJSConfig.templateID,
          templateParams
        );

        this.showSuccessMessage = true;
        this.contactForm.reset();

      } catch (error) {
        console.error('Erreur lors de l\'envoi:', error);
        this.showErrorMessage = true;
      } finally {
        this.isSubmitting = false;

        setTimeout(() => {
          this.showSuccessMessage = false;
          this.showErrorMessage = false;
        }, 5000);
      }
    } else {
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
    }
  }

  toggleFaq(faq: FAQ): void {
    faq.isOpen = !faq.isOpen;
  }

  get name() { return this.contactForm.get('name'); }
  get message() { return this.contactForm.get('message'); }
}
