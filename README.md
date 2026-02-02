# Animal - Veterinary Clinic Website

A modern, professional website for **"Animal" Veterinary Clinic** (Przychodnia Weterynaryjna Animal), located in Częstochowa, Poland.

## About the Business

Animal Veterinary Clinic is a full-service veterinary practice providing comprehensive pet healthcare services in Częstochowa since over 20 years. The clinic is an official partner of the City of Częstochowa in the Animal Homelessness Prevention Program and collaborates with foundations like Elpis and OTOZ Animals.

### Services Offered

- **Diagnostic Imaging** - Digital X-ray, ultrasound with Doppler, echocardiography, endoscopy
- **In-house Laboratory** - Blood tests, urinalysis, fecal exams with rapid results
- **Surgery & Anesthesiology** - Inhalation anesthesia, soft tissue surgery, orthopedics, dental surgery
- **Preventive Care** - Vaccinations, deworming, dermatology, cardiology, dietary consultation
- **Microscopy** - Cytology, fine-needle biopsy, parasite identification
- **Travel Documentation** - EU pet passports, microchipping, international travel certification

### Contact Information

- **Address:** ul. POW 33, 42-217 Częstochowa, Poland
- **Phone:** +48 34 361-36-24
- **Hours:** Mon-Fri 9:00-19:00, Sat 9:00-14:00

## Technology Stack

- **Framework:** Angular 21 (Standalone Components)
- **Styling:** Tailwind CSS with custom glass-morphism design
- **Language:** TypeScript 5.9
- **Build Tool:** Angular CLI with Vite
- **Fonts:** Inter, Playfair Display (Google Fonts)

## Features

- Responsive design optimized for all devices
- Premium glass-morphism UI effects
- Smooth scroll animations with Intersection Observer
- SEO optimized with Schema.org markup for local business
- Open Graph and Twitter Card meta tags
- Smart navigation with scroll-aware state changes

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The development server will start at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Production files will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── app.component.ts      # Root component with navigation
│   ├── app.routes.ts         # Route configuration
│   └── pages/
│       ├── home.component.ts     # Homepage with hero & services preview
│       ├── services.component.ts # Full services listing
│       ├── about.component.ts    # About the clinic
│       └── contact.component.ts  # Contact information
├── public/
│   └── assets/               # Static assets (logo, images)
├── index.html                # Main HTML with SEO tags & styles
├── index.tsx                 # Angular bootstrap entry
├── angular.json              # Angular CLI configuration
└── package.json
```

## Deployment

This project is configured for easy deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect Angular and configure the build
3. Deploy with zero configuration needed

## License

This project is proprietary software for Animal Veterinary Clinic.

---

Built with care for pets and their families.
