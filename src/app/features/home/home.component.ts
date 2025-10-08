import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {

  displayedName = '';
  fullName = 'Gaël El Mokhtari';
  isTyping = true;
  private typingInterval: any;

  ngOnInit(): void {
    this.startTypingAnimation();
  }

  ngOnDestroy(): void {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }
  }

  private startTypingAnimation(): void {
    let currentIndex = 0;

    this.typingInterval = setInterval(() => {
      if (currentIndex <= this.fullName.length) {
        this.displayedName = this.fullName.substring(0, currentIndex);
        currentIndex++;
      } else {
        this.isTyping = false;
        clearInterval(this.typingInterval);
      }
    }, 150);
  }

  downloadCV(event: Event): void {
    event.preventDefault();
    window.open('assets/cv/CV-Gael-El-Mokhtari.pdf', '_blank');
  }
}
