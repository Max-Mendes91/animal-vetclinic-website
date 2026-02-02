import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- === ABOUT US PAGE === -->
    <section class="relative bg-infinite-flow pt-12 md:pt-0">
      
      <!-- Hero Quote -->
      <div class="relative py-24 md:py-32 bg-slate-50 overflow-hidden">
        <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2D5A27]/5 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>
        
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center animate-slide-up">
          <svg class="h-12 w-12 text-[#2D5A27]/20 mx-auto mb-6" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.552-7.104 6.624-9.024L25.864 4z" />
          </svg>
          <blockquote class="text-3xl md:text-5xl font-serif text-slate-800 leading-tight italic">
            „Nie bój się. Pan doktor tylko tak groźnie wygląda.”
          </blockquote>
          <p class="mt-8 text-[#2D5A27] font-semibold tracking-widest uppercase text-sm font-sans">
            Witamy w Animal Clinic
          </p>
        </div>
      </div>

      <!-- Team Members -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-24">
        
        <!-- Member 1: Olgierd -->
        <div class="grid md:grid-cols-2 gap-12 lg:gap-20 items-center animate-slide-up delay-100">
          <!-- Photo -->
          <div class="relative order-1 md:order-1">
            <div class="absolute inset-0 bg-[#2D5A27]/10 rounded-3xl transform translate-x-4 translate-y-4"></div>
            <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=2070&auto=format&fit=crop" class="relative rounded-3xl shadow-xl w-full object-cover h-[500px] md:h-[600px] border border-white" alt="Lek. wet. Olgierd Piotrowski">
            
            <!-- Floating Badge -->
            <div class="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg border border-slate-100 max-w-[200px]">
              <p class="text-4xl font-serif font-bold text-[#2D5A27]">4.</p>
              <p class="text-sm text-slate-600 font-sans font-medium leading-tight mt-1">Pokolenie w weterynarii</p>
            </div>
          </div>
          
          <!-- Text -->
          <div class="order-2 md:order-2 space-y-8">
            <div>
              <h3 class="text-4xl font-serif font-bold text-slate-900 mb-2">lek. wet. Olgierd Piotrowski</h3>
              <p class="text-[#2D5A27] font-medium text-lg font-sans">Tradycja i Precyzja</p>
            </div>
            
            <div class="space-y-4 text-slate-600 leading-relaxed font-sans text-lg">
              <p>
                Lekarz weterynarii w czwartym pokoleniu – weterynaria to dla niego nie tylko zawód, ale rodzinne dziedzictwo przekazywane z ojca na syna.
              </p>
              <p>
                Specjalista chirurg i dumny członek Śląskiej Polikliniki Weterynaryjnej. W swojej pracy łączy wieloletnią tradycję lekarską z najnowocześniejszymi technikami operacyjnymi, zapewniając bezpieczeństwo nawet w najbardziej skomplikowanych przypadkach.
              </p>
            </div>

            <!-- Interests -->
            <div class="pt-6 border-t border-slate-100">
               <h4 class="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4 font-sans">Prywatnie</h4>
               <div class="flex gap-6">
                 <div class="flex items-center gap-3 text-slate-600">
                   <div class="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /> <!-- Generic for hobby -->
                      </svg>
                   </div>
                   <span class="font-medium font-sans">Pszczelarstwo</span>
                 </div>
                 <div class="flex items-center gap-3 text-slate-600">
                    <div class="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-[#2D5A27]">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                   <span class="font-medium font-sans">Tenis</span>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <!-- Member 2: Artur -->
        <div class="grid md:grid-cols-2 gap-12 lg:gap-20 items-center animate-slide-up delay-200">
           <!-- Text -->
           <div class="order-2 md:order-1 space-y-8">
            <div>
              <h3 class="text-4xl font-serif font-bold text-slate-900 mb-2">lek. wet. Artur Piega</h3>
              <p class="text-[#2D5A27] font-medium text-lg font-sans">Wiedza i Doświadczenie</p>
            </div>
            
            <div class="space-y-4 text-slate-600 leading-relaxed font-sans text-lg">
              <p>
                Absolwent prestiżowej Szkoły Głównej Gospodarstwa Wiejskiego (SGGW) w Warszawie. Jego konikiem są choroby wewnętrzne oraz zaawansowana radiologia.
              </p>
              <p>
                Dzięki wnikliwej analizie i szerokiej wiedzy teoretycznej, stawia trafne diagnozy w najtrudniejszych przypadkach, gdzie inni rozkładają ręce. Ceniony za spokój i profesjonalne podejście do każdego pacjenta.
              </p>
            </div>

            <!-- Interests -->
            <div class="pt-6 border-t border-slate-100">
               <h4 class="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4 font-sans">Zainteresowania</h4>
               <div class="flex flex-wrap gap-6">
                 <div class="flex items-center gap-3 text-slate-600">
                   <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                   </div>
                   <span class="font-medium font-sans">Geografia</span>
                 </div>
                 <div class="flex items-center gap-3 text-slate-600">
                    <div class="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                   <span class="font-medium font-sans">Historia</span>
                 </div>
                  <div class="flex items-center gap-3 text-slate-600">
                    <div class="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                   <span class="font-medium font-sans">Siatkówka</span>
                 </div>
               </div>
            </div>
          </div>

           <!-- Photo -->
          <div class="relative order-1 md:order-2">
            <div class="absolute inset-0 bg-[#2D5A27]/10 rounded-3xl transform translate-x-4 translate-y-4"></div>
            <img src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070&auto=format&fit=crop" class="relative rounded-3xl shadow-xl w-full object-cover h-[500px] md:h-[600px] border border-white" alt="Lek. wet. Artur Piega">
            
            <!-- Floating Badge -->
            <div class="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-slate-100 max-w-[200px]">
              <p class="text-xl font-serif font-bold text-[#2D5A27]">SGGW</p>
              <p class="text-sm text-slate-600 font-sans font-medium leading-tight mt-1">Absolwent Warszawa</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  `
})
export class AboutComponent {}
