import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  image: string;
  icon: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- === SERVICES PAGE === -->
    <section class="relative py-24 bg-infinite-flow overflow-hidden pt-32">
      <!-- Header -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10 animate-slide-up">
        <div class="text-center max-w-3xl mx-auto space-y-6">
          <span class="inline-block px-4 py-1.5 rounded-full bg-[#2D5A27]/10 text-[#2D5A27] text-sm font-semibold tracking-wide uppercase font-sans">
            Nasze Usługi
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight font-serif">
            Profesjonalna Opieka Weterynaryjna
          </h2>
          <p class="text-xl text-slate-600 leading-relaxed font-sans">
            Zaufanie budowane latami, wspierane nowoczesną technologią. Oferujemy kompleksową opiekę medyczną na najwyższym poziomie.
          </p>
        </div>
      </div>

      <!-- Services Grid -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <!-- Dynamic Service Cards -->
          @for (service of servicesList; track service.id) {
            <div class="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-[#2D5A27]/20 transition-all duration-300 overflow-hidden flex flex-col h-full animate-slide-up delay-100">
              <!-- Image Area -->
              <div class="h-56 relative overflow-hidden bg-slate-100">
                <img [src]="service.image" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" [alt]="service.title">
                <div class="absolute inset-0 bg-[#2D5A27]/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              
              <!-- Content Area -->
              <div class="p-8 flex-1 flex flex-col">
                <div class="w-12 h-12 bg-[#2D5A27]/10 rounded-xl flex items-center justify-center text-[#2D5A27] mb-6 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" [attr.d]="service.icon" />
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-slate-900 mb-3 font-serif min-h-[56px]">{{ service.title }}</h3>
                <p class="text-slate-600 leading-relaxed text-sm flex-1 font-sans">
                  {{ service.shortDesc }}
                </p>
                <div class="mt-6 pt-6 border-t border-slate-100">
                  <button (click)="openService(service)" class="text-[#2D5A27] font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all font-sans cursor-pointer">
                    Szczegóły zabiegu <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </div>
            </div>
          }

        </div>
      </div>
    </section>

    <!-- SERVICE DETAIL MODAL -->
    @if (activeService()) {
      <div class="fixed inset-0 z-[70] flex items-center justify-center p-4 overflow-y-auto">
        <div class="absolute inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity" (click)="closeService()"></div>
        
        <div class="relative bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl animate-[fadeIn_0.3s_ease-out] flex flex-col md:flex-row my-8">
          <!-- Close Button -->
          <button (click)="closeService()" class="absolute top-4 right-4 z-20 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-slate-500 hover:text-[#2D5A27] transition-colors shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Image Side (Top on mobile, Left on Desktop) -->
          <div class="w-full md:w-2/5 h-64 md:h-auto relative">
            <img [src]="activeService()?.image" class="absolute inset-0 w-full h-full object-cover" [alt]="activeService()?.title">
            <div class="absolute inset-0 bg-[#2D5A27]/20"></div>
          </div>

          <!-- Content Side -->
          <div class="w-full md:w-3/5 p-8 md:p-10 flex flex-col">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-10 h-10 bg-[#2D5A27]/10 rounded-lg flex items-center justify-center text-[#2D5A27]">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" [attr.d]="activeService()?.icon" />
                 </svg>
              </div>
              <span class="text-sm font-bold text-[#2D5A27] uppercase tracking-wider font-sans">Szczegóły Usługi</span>
            </div>

            <h2 class="text-3xl font-bold text-slate-900 mb-4 font-serif">{{ activeService()?.title }}</h2>
            
            <div class="prose prose-slate prose-p:font-sans text-slate-600 mb-8 leading-relaxed">
              <p>{{ activeService()?.fullDesc }}</p>
            </div>

            <div class="mt-auto">
              <h4 class="font-bold text-slate-900 mb-3 font-sans text-sm uppercase tracking-wide">Zakres usług:</h4>
              <ul class="space-y-2 mb-8">
                @for (feature of activeService()?.features; track feature) {
                  <li class="flex items-center gap-3 text-slate-600 font-sans text-sm">
                    <svg class="w-5 h-5 text-[#2D5A27]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    {{ feature }}
                  </li>
                }
              </ul>

              <a routerLink="/contact" (click)="closeService()" class="block w-full text-center py-4 bg-[#2D5A27] text-white rounded-xl font-bold hover:bg-[#23451e] transition-colors shadow-lg shadow-[#2D5A27]/20 font-sans cursor-pointer">
                Umów wizytę teraz
              </a>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class ServicesComponent {
  activeService = signal<ServiceItem | null>(null);

  servicesList: ServiceItem[] = [
    {
      id: 'diag',
      title: 'Diagnostyka Obrazowa',
      shortDesc: 'Zaawansowane USG, cyfrowe RTG oraz EKG. Szybkie i precyzyjne wykrycie problemów.',
      fullDesc: 'Dysponujemy najnowszej generacji sprzętem do diagnostyki obrazowej, który pozwala nam zaglądnąć w głąb organizmu Twojego pupila bez inwazyjnych zabiegów. Nasza pracownia RTG jest w pełni cyfrowa, co gwarantuje najwyższą jakość zdjęć i minimalną dawkę promieniowania. Badania USG wykonujemy aparatem klasy premium z głowicami kardiologicznymi.',
      features: ['Cyfrowe RTG (wynik w 5 min)', 'USG z Dopplerem', 'Echo serca', 'Endoskopia'],
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop', // Medical screen/tech
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
    },
    {
      id: 'lab',
      title: 'Laboratorium Analityczne',
      shortDesc: 'Badania krwi, moczu i kału na miejscu. Wyniki błyskawicznie.',
      fullDesc: 'Czas to zdrowie. Dlatego stworzyliśmy własne, w pełni wyposażone laboratorium na terenie kliniki. Nie wysyłamy próbek do zewnętrznych firm – badamy je na miejscu. Dzięki temu wyniki morfologii i biochemii krwi otrzymujemy w ciągu 15 minut, co pozwala na natychmiastowe wdrożenie odpowiedniego leczenia.',
      features: ['Morfologia i biochemia', 'Badania hormonalne', 'Rozmazy krwi', 'Badania moczu i kału'],
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800&auto=format&fit=crop', // Lab
      icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z'
    },
    {
      id: 'surg',
      title: 'Chirurgia i Anestezjologia',
      shortDesc: 'Zabiegi w sterylnych warunkach. Pełny monitoring funkcji życiowych.',
      fullDesc: 'Sala operacyjna to serce naszej kliniki. Wyposażona w aparat do narkozy wziewnej, kardiomonitor i respirator. Każdy zabieg przeprowadza zespół składający się z chirurga i anestezjologa. Stosujemy najbezpieczniejsze protokoły znieczulenia, minimalizując ryzyko nawet u starszych pacjentów.',
      features: ['Narkoza wziewna', 'Chirurgia miękka', 'Ortopedia', 'Stomatologia operacyjna'],
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800&auto=format&fit=crop', // Surgery
      icon: 'M12 4v16m8-8H4'
    },
    {
      id: 'treat',
      title: 'Profilaktyka i Leczenie',
      shortDesc: 'Szczepienia, odrobaczanie, leczenie chorób wewnętrznych.',
      fullDesc: 'Lepiej zapobiegać niż leczyć. Prowadzimy kompleksowe programy profilaktyczne dostosowane do wieku i rasy Twojego zwierzaka. W przypadku choroby, nasi interniści dysponują wiedzą i narzędziami, by leczyć schorzenia dermatologiczne, kardiologiczne, gastrologiczne i wiele innych.',
      features: ['Szczepienia ochronne', 'Dermatologia', 'Kardiologia', 'Dietetyka'],
      image: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&q=80&w=800', // Professional Vet Exam
      icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
    },
    {
      id: 'micro',
      title: 'Badania Mikroskopowe',
      shortDesc: 'Cytologia i dermatologia. Szybka identyfikacja pasożytów i zmian.',
      fullDesc: 'Mikroskop to nasze trzecie oko. Dzięki badaniom cytologicznym wykonywanym podczas wizyty, często jesteśmy w stanie postawić diagnozę w ciągu kilku minut. Badamy zeskrobiny skórne, wymazy z uszu oraz wykonujemy biopsje cienkoigłowe zmian guzowatych.',
      features: ['Cytologia skóry i ucha', 'Biopsja cienkoigłowa', 'Badanie włosa', 'Rozpoznawanie pasożytów'],
      image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800&auto=format&fit=crop', // Scientist/Vet with microscope
      icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
    },
    {
      id: 'docs',
      title: 'Paszporty i Dokumentacja',
      shortDesc: 'Czipowanie i dokumenty wyjazdowe UE.',
      fullDesc: 'Planujesz podróż z pupilem? Zajmujemy się wszelkimi formalnościami. Jesteśmy uprawnieni do wystawiania paszportów UE, czipowania zwierząt oraz wprowadzania danych do międzynarodowych baz. Pomagamy również w przygotowaniu dokumentacji do krajów spoza Unii Europejskiej.',
      features: ['Paszporty UE', 'Mikroczipy (Czipowanie)', 'Wpisy do bazy Safe-Animal', 'Legalizacja wyjazdu'],
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop', // Documents
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
    }
  ];

  openService(service: ServiceItem) {
    this.activeService.set(service);
  }

  closeService() {
    this.activeService.set(null);
  }
}
