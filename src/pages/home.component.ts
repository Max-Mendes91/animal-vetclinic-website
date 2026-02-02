import { Component, AfterViewInit, ElementRef, ViewChildren, QueryList, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- === INFINITE LIQUID CANVAS WRAPPER (High-Class Sparkled Mesh) === -->
    <div class="relative w-full min-h-screen bg-infinite-flow overflow-hidden pb-32">
      
      <!-- Organic Decor Elements (Subtle Mesh Enhancers) -->
      <div class="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-100/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div class="absolute top-[40%] left-[-200px] w-[600px] h-[600px] bg-mint-100/40 rounded-full blur-[100px] pointer-events-none"></div>
      
      <!-- === PART 1: THE HERO === -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-32 lg:pt-40 mb-32">
        <div class="grid lg:grid-cols-12 gap-12 items-center">
          
          <!-- Text Flow -->
          <div class="lg:col-span-7 space-y-10">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/40 backdrop-blur-md rounded-full border border-white/60 shadow-sm animate-slide-up">
              <span class="w-1.5 h-1.5 rounded-full bg-[#1B3022]"></span>
              <span class="text-xs font-bold tracking-widest uppercase font-sans text-[#1B3022]">Medycyna Przyszłości</span>
            </div>

            <h1 class="text-6xl lg:text-8xl font-bold text-slate-900 leading-[1.05] tracking-tight font-serif animate-slide-right">
              Medyczne Serce <br>
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#1B3022] via-emerald-800 to-emerald-600">Częstochowy.</span>
            </h1>
            
            <p class="text-xl text-slate-600 max-w-lg leading-relaxed font-sans font-light animate-slide-right delay-200">
              Gdzie zaawansowana technologia spotyka się z empatią. Tworzymy nowe standardy opieki weterynaryjnej, łącząc wiedzę pokoleń z innowacjami jutra.
            </p>
            
            <div class="flex flex-wrap items-center gap-5 animate-slide-right delay-300">
              <a routerLink="/contact" class="btn-premium-ghost px-10 py-5 rounded-full font-bold shadow-lg shadow-emerald-900/5 cursor-pointer text-lg">
                Umów Wizytę
              </a>
              
              <div class="flex items-center gap-3 px-6 py-4 glass-card rounded-full cursor-pointer hover:bg-white/80 transition-colors">
                 <div class="text-sm">
                    <p class="font-bold text-slate-800">446 opinii na Google</p>
                    <p class="text-xs text-slate-500">4.8 ★ • 20+ lat doświadczenia</p>
                 </div>
              </div>
            </div>
          </div>

          <!-- Hero Image -->
          <div class="lg:col-span-5 relative lg:translate-y-12 animate-slide-up delay-200 group cursor-pointer">
             <div class="relative rounded-[3rem] overflow-hidden shadow-2xl border-[6px] border-white/40 transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(27,48,34,0.3)] group-hover:border-white/60">
                <img
                  src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?q=80&w=1200&auto=format&fit=crop"
                  class="w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-110"
                  alt="Cute dog and cat together">
                <div class="absolute inset-0 bg-gradient-to-t from-[#1B3022]/40 to-transparent"></div>
                
                <div class="absolute bottom-8 left-8 right-8 glass-card p-6 rounded-2xl flex items-center justify-between">
                   <div>
                     <p class="text-xs font-bold text-[#1B3022] uppercase tracking-wider">Otwarte</p>
                     <p class="font-serif font-bold text-lg text-slate-900">Pn-Pt: 9:00 - 19:00</p>
                   </div>
                   <div class="h-12 w-12 bg-[#1B3022] text-white rounded-full flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      <!-- === PART 2: THE FLOW (Services - ASYMMETRICAL ENTRANCE) === -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-40">
        <div class="grid lg:grid-cols-12 gap-8 items-start">
          
          <!-- Narrative text (ENTERS FROM LEFT) -->
          <div #revealItem class="reveal-on-scroll from-left lg:col-span-4 lg:sticky lg:top-32 space-y-6 pt-12">
            <span class="text-[#1B3022] font-bold tracking-widest uppercase text-xs font-sans">Holistyczne Podejście</span>
            <h2 class="text-4xl font-serif font-bold text-slate-900 leading-tight">
              Dla tych, którzy znaczą <br>
              <span class="italic text-emerald-700">najwięcej.</span>
            </h2>
            <p class="text-slate-600 font-sans leading-relaxed">
              W naszej klinice nie ma "przypadków". Są historie, emocje i życie, o które walczymy z pełnym zaangażowaniem.
            </p>
            <a routerLink="/services" class="inline-flex items-center text-[#1B3022] font-bold border-b border-[#1B3022] pb-1 hover:text-emerald-600 transition-colors">
              Zobacz wszystkie usługi
            </a>
          </div>

          <!-- SYNCHRONIZED PREMIUM GLASS CARDS (ENTER FROM RIGHT) -->
          <div class="lg:col-span-8 grid md:grid-cols-2 gap-6">
             <!-- Card 1 (Offset Down + Stagger 1) -->
             <div #revealItem class="reveal-on-scroll from-right stagger-1 glass-card p-8 rounded-3xl mt-12 cursor-pointer group flex flex-col justify-between" routerLink="/services">
                <div>
                   <div class="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-[#1B3022] mb-6 group-hover:bg-white group-hover:text-[#1B3022] transition-colors shadow-sm">
                     <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   </div>
                   <h3 class="text-xl font-bold text-slate-900 font-serif mb-3">Profilaktyka</h3>
                   <p class="text-sm text-slate-600 leading-relaxed font-sans group-hover:text-slate-800 transition-colors">
                     Kompleksowe badania okresowe. Klucz do długowieczności.
                   </p>
                </div>
                <div class="mt-4 flex justify-end">
                   <span class="text-[#1B3022] opacity-0 group-hover:opacity-100 transition-opacity text-xl">→</span>
                </div>
             </div>

             <!-- Card 2 (Standard + Stagger 2) -->
             <div #revealItem class="reveal-on-scroll from-right stagger-2 glass-card p-8 rounded-3xl cursor-pointer group flex flex-col justify-between" routerLink="/services">
                <div>
                   <div class="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-[#1B3022] mb-6 group-hover:bg-white group-hover:text-[#1B3022] transition-colors shadow-sm">
                     <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                   </div>
                   <h3 class="text-xl font-bold text-slate-900 font-serif mb-3">Chirurgia</h3>
                   <p class="text-sm text-slate-600 leading-relaxed font-sans group-hover:text-slate-800 transition-colors">
                     Bezpieczna anestezjologia i precyzyjne zabiegi w sterylnych warunkach.
                   </p>
                </div>
                <div class="mt-4 flex justify-end">
                   <span class="text-[#1B3022] opacity-0 group-hover:opacity-100 transition-opacity text-xl">→</span>
                </div>
             </div>

             <!-- Card 3 (Full Width + Stagger 3) -->
             <div #revealItem class="reveal-on-scroll from-right stagger-3 md:col-span-2 glass-card p-8 rounded-3xl cursor-pointer group flex items-center gap-6" routerLink="/services">
                <div class="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-[#1B3022] shrink-0 group-hover:bg-white group-hover:text-[#1B3022] transition-colors shadow-sm">
                   <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                </div>
                <div>
                   <h3 class="text-xl font-bold text-slate-900 font-serif mb-1">Sklep & Apteka</h3>
                   <p class="text-sm text-slate-600 leading-relaxed font-sans group-hover:text-slate-800 transition-colors">Specjalistyczne diety i leki dostępne od ręki na miejscu.</p>
                </div>
                <div class="ml-auto">
                   <span class="text-[#1B3022] opacity-0 group-hover:opacity-100 transition-opacity text-xl">→</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      <!-- === PART 3: THE AUTHORITY (Standard Fade Up) === -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Large Card -->
        <div #revealItem class="reveal-on-scroll fade-up bg-elite-plus rounded-[3rem] p-10 md:p-16 relative overflow-hidden text-white border border-white/5 shadow-2xl">
          
          <div class="grid lg:grid-cols-2 gap-16 relative z-10 items-center">
            
            <!-- Strategic Copy -->
            <div class="space-y-8">
               <div class="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.5)]"></span>
                <span class="text-xs font-bold tracking-[0.2em] uppercase font-sans text-emerald-100">Partner Strategiczny</span>
              </div>
              
              <h2 class="text-4xl lg:text-5xl font-serif font-bold leading-tight">
                Standardy Medyczne, <br>
                Którym Ufa Cała <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 to-white">Częstochowa.</span>
              </h2>

              <p class="text-lg text-emerald-100/70 font-light leading-relaxed border-l-2 border-emerald-500/30 pl-6">
                Jesteśmy dumni, że Urząd Miasta wybrał naszą klinikę jako głównego partnera w Programie Walki z Bezdomnością Zwierząt. To dowód najwyższego zaufania publicznego.
              </p>

              <!-- Action Area -->
              <div class="pt-8 flex flex-col md:flex-row gap-8 md:items-center">
                <a routerLink="/contact" class="group relative inline-flex items-center justify-center bg-white text-[#0B1812] px-8 py-4 rounded-2xl font-bold font-sans transition-all hover:bg-emerald-50 hover:scale-[1.02] shadow-[0_0_30px_rgba(255,255,255,0.15)] overflow-hidden shrink-0">
                   <span class="relative z-10 flex items-center gap-3">
                     Sprawdź Program Miejski
                     <svg class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                   </span>
                </a>
                <div class="hidden md:block w-px h-12 bg-white/10"></div>
                <div class="flex flex-col gap-3">
                   <span class="text-[10px] text-emerald-200/50 uppercase tracking-[0.2em] font-bold">Wspieramy</span>
                   <div class="flex flex-wrap gap-3">
                      <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-default">
                         <svg class="w-4 h-4 text-rose-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path></svg>
                         <span class="font-serif font-medium text-white text-sm">Fundacja Elpis</span>
                      </div>
                      <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-default">
                         <div class="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                         <span class="font-serif font-medium text-white text-sm">OTOZ Animals</span>
                      </div>
                   </div>
                </div>
              </div>
            </div>

            <!-- Trust Anchors (Right Column) -->
            <div class="flex flex-col justify-center space-y-5">
               <div class="hover-shine flex items-center gap-6 p-6 rounded-3xl bg-[#ffffff05] border border-white/5 transition-all duration-500 group cursor-default">
                  <div class="w-16 h-16 bg-gradient-to-br from-white to-slate-200 rounded-2xl flex items-center justify-center text-[#1B3022] shadow-xl shrink-0 group-hover:scale-110 transition-transform duration-500">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  </div>
                  <div>
                    <h4 class="text-xl font-bold font-serif text-white group-hover:text-emerald-200 transition-colors">Urząd Miasta</h4>
                    <p class="text-sm text-emerald-100/50 mt-1 font-light">Oficjalny Punkt Realizacji Programu</p>
                  </div>
               </div>
               <div class="hover-shine flex items-center gap-6 p-6 rounded-3xl bg-[#ffffff05] border border-white/5 transition-all duration-500 group cursor-default">
                  <div class="w-16 h-16 bg-gradient-to-br from-white to-slate-200 rounded-2xl flex items-center justify-center text-rose-500 shadow-xl shrink-0 group-hover:scale-110 transition-transform duration-500">
                     <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  </div>
                  <div>
                    <h4 class="text-xl font-bold font-serif text-white group-hover:text-rose-200 transition-colors">Partner Fundacji</h4>
                    <p class="text-sm text-emerald-100/50 mt-1 font-light">Opieka dla zwierząt wykluczonych</p>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  `
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('revealItem') revealItems!: QueryList<ElementRef>;
  observer!: IntersectionObserver;

  ngAfterViewInit() {
    this.setupIntersectionObserver();
  }

  setupIntersectionObserver() {
    const options = {
      root: null, // viewport
      rootMargin: '0px',
      threshold: 0.15 // Trigger when 15% visible
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add the active class to trigger CSS animation
          entry.target.classList.add('reveal-active');
          // Once revealed, we don't need to observe it anymore (one-time reveal)
          this.observer.unobserve(entry.target);
        }
      });
    }, options);

    this.revealItems.forEach(item => {
      this.observer.observe(item.nativeElement);
    });
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}