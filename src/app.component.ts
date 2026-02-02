import { Component, signal, HostListener, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive]
})
export class AppComponent {
  mobileMenuOpen = signal<boolean>(false);

  // === SMART SCROLL STATE ===
  scrollY = signal<number>(0);

  // Computed states for cleaner template logic
  // State 1: At Top (Transparent) -> ScrollY < 50
  isAtTop = computed(() => this.scrollY() < 50);

  // State 2: Hidden (Scrolling out) -> ScrollY between 50 and 700 (Hero Height approx)
  isHidden = computed(() => this.scrollY() >= 50 && this.scrollY() < 700);

  // State 3: Re-Appear (Glass) -> ScrollY >= 700
  isScrolledPastHero = computed(() => this.scrollY() >= 700);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrollY.set(window.scrollY);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  // Helper to close mobile menu when clicking a link
  closeMenu() {
    this.mobileMenuOpen.set(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}