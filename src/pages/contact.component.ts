import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="min-h-screen pt-24 pb-12 bg-infinite-flow overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-2xl mx-auto mb-16 animate-slide-up">
          <span class="inline-block px-4 py-1.5 rounded-full bg-[#2D5A27]/10 text-[#2D5A27] text-sm font-semibold tracking-wide uppercase font-sans mb-4">
            Kontakt & Grafik
          </span>
          <h1 class="text-4xl md:text-6xl font-bold text-slate-900 font-serif mb-6">
            Jesteśmy do Państwa dyspozycji
          </h1>
          <p class="text-xl text-slate-600 font-sans">
            Zapraszamy do kontaktu i wizyt w naszej przychodni w Częstochowie.
          </p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12 items-start">
          
          <!-- Contact Info Column -->
          <div class="space-y-8 animate-slide-up delay-100">
            
            <!-- Main Info Card -->
            <div class="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 shadow-lg relative overflow-hidden group">
               <!-- Decorative Blob -->
               <div class="absolute top-0 right-0 w-64 h-64 bg-[#2D5A27]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#2D5A27]/10 transition-colors duration-500"></div>

              <h2 class="text-2xl font-bold text-slate-900 font-serif mb-6 flex items-center gap-3">
                <div class="w-10 h-10 bg-[#2D5A27] rounded-full flex items-center justify-center text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                Dane Kontaktowe
              </h2>

              <div class="space-y-6 font-sans">
                <div>
                  <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Adres</p>
                  <p class="text-lg text-slate-900 font-semibold">ul. POW 33</p>
                  <p class="text-slate-600">42-217 Częstochowa</p>
                  <p class="text-xs text-[#2D5A27] font-medium mt-1 flex items-center gap-1">
                    (róg z ul. Focha, za sklepem "Żabka")
                  </p>
                </div>

                <div>
                  <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Rejestracja Ogólna</p>
                  <a href="tel:+48343613624" class="text-2xl font-serif font-bold text-[#2D5A27] hover:underline decoration-2 underline-offset-4 transition-all">
                    34 361-36-24
                  </a>
                </div>

                <div>
                  <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Godziny Otwarcia</p>
                  <div class="flex justify-between max-w-xs text-slate-700">
                    <span>Poniedziałek - Piątek</span>
                    <span class="font-medium">9:00 – 19:00</span>
                  </div>
                  <div class="flex justify-between max-w-xs text-slate-700 mt-1">
                    <span>Sobota</span>
                    <span class="font-medium">9:00 – 14:00</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Doctors Schedule Card -->
             <div class="bg-white rounded-[2.5rem] p-8 border-2 border-slate-100 shadow-xl relative overflow-hidden">
                <h3 class="text-xl font-bold text-slate-900 font-serif mb-6 flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#2D5A27]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Dyżury Lekarzy
                </h3>

                <div class="space-y-8">
                  <!-- Olgierd -->
                  <div class="group">
                    <div class="flex items-start justify-between mb-2">
                       <div>
                         <p class="font-bold text-slate-900 text-lg">Lek. wet. Olgierd Piotrowski</p>
                         <a href="tel:+48606392358" class="text-sm text-[#2D5A27] font-medium hover:underline">kom. 606 392 358</a>
                       </div>
                    </div>
                    <div class="bg-slate-50 rounded-xl p-4 text-sm space-y-2">
                      <div class="flex justify-between items-center border-b border-slate-200 pb-2">
                        <span class="text-slate-500">Pon, Śr, Pt</span>
                        <span class="font-bold text-slate-800 bg-white px-2 py-1 rounded shadow-sm">9:00 - 13:00</span>
                      </div>
                      <div class="flex justify-between items-center pt-1">
                        <span class="text-slate-500">Wt, Czw</span>
                        <span class="font-bold text-slate-800 bg-white px-2 py-1 rounded shadow-sm">14:00 - 19:00</span>
                      </div>
                    </div>
                  </div>

                  <!-- Artur -->
                  <div class="group">
                    <div class="flex items-start justify-between mb-2">
                       <div>
                         <p class="font-bold text-slate-900 text-lg">Lek. wet. Artur Piega</p>
                         <a href="tel:+48667888090" class="text-sm text-[#2D5A27] font-medium hover:underline">kom. 667 888 090</a>
                       </div>
                    </div>
                    <div class="bg-slate-50 rounded-xl p-4 text-sm space-y-2">
                      <div class="flex justify-between items-center border-b border-slate-200 pb-2">
                        <span class="text-slate-500">Wt, Czw</span>
                        <span class="font-bold text-slate-800 bg-white px-2 py-1 rounded shadow-sm">9:00 - 13:00</span>
                      </div>
                      <div class="flex justify-between items-center pt-1">
                        <span class="text-slate-500">Pon, Śr, Pt</span>
                        <span class="font-bold text-slate-800 bg-white px-2 py-1 rounded shadow-sm">14:00 - 19:00</span>
                      </div>
                    </div>
                  </div>
                </div>

             </div>
          </div>

          <!-- Map Container (Right Column) -->
          <div class="h-[600px] lg:h-full min-h-[600px] bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white animate-slide-up delay-200 relative">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2520.579483324638!2d19.11794791574341!3d50.82054617952814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4710b5c16110037b%3A0x6e788523267d353!2sPolskiej%20Organizacji%20Wojskowej%2033%2C%2042-200%20Cz%C4%99stochowa%2C%20Poland!5e0!3m2!1sen!2sus!4v1645451234567!5m2!1sen!2sus" 
               width="100%" 
               height="100%" 
               style="border:0;" 
               allowfullscreen="" 
               loading="lazy"
               class="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-700"
             ></iframe>
             
             <!-- Overlay badge -->
             <div class="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 max-w-xs pointer-events-none">
                <p class="font-bold text-slate-800 text-sm">Parking dla Klientów</p>
                <p class="text-xs text-slate-600 mt-1">Dostępny bezpośrednio przed wejściem do przychodni od ulicy POW.</p>
             </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class ContactComponent {}