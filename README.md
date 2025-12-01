# Autoservice Militari - Website

Website premium pentru Autoservice Militari, construit cu Next.js 14, TypeScript, Tailwind CSS și Framer Motion.

## 🚀 Caracteristici

- **Design Premium**: Interfață modernă și profesională
- **Animații Elegante**: Efecte subtile și impresionante cu Framer Motion
- **Responsive**: Optimizat pentru toate dispozitivele
- **SEO Optimizat**: Metadata completă, OpenGraph, Schema.org
- **Performanță**: Next.js 14 cu App Router pentru viteze maxime

## 📋 Cerințe

- Node.js 18+ 
- npm sau yarn

## 🛠️ Instalare

1. **Instalează dependențele:**
```bash
npm install
```

sau

```bash
yarn install
```

## ▶️ Rulare

### Mod Development

```bash
npm run dev
```

sau

```bash
yarn dev
```

Apoi deschide [http://localhost:3000](http://localhost:3000) în browser.

### Build pentru producție

```bash
npm run build
```

sau

```bash
yarn build
```

### Start producție

```bash
npm start
```

sau

```bash
yarn start
```

## 📁 Structura proiectului

```
autoservice-militari/
├── app/
│   ├── page.tsx              # Pagina principală (Acasă)
│   ├── layout.tsx            # Layout principal cu metadata SEO
│   ├── globals.css           # Stiluri globale
│   ├── despre-noi/
│   │   └── page.tsx          # Pagina Despre noi
│   ├── servicii/
│   │   └── page.tsx          # Pagina Servicii
│   ├── contact/
│   │   └── page.tsx          # Pagina Contact
│   └── galerie/
│       └── page.tsx          # Pagina Galerie
├── components/
│   ├── Navigation.tsx        # Meniu de navigare
│   ├── Footer.tsx            # Footer premium
│   ├── HeroSection.tsx       # Hero section cu video
│   ├── DiagnosticLive.tsx   # Secțiunea Diagnostic Live
│   ├── ServiceCard.tsx      # Carduri servicii cu animație 3D
│   ├── TestimonialsSlider.tsx # Slider testimoniale
│   └── WhyUs.tsx            # Secțiunea De ce noi
├── public/                   # Fișiere statice (imagini, video)
└── package.json
```

## 🎨 Elemente speciale implementate

### 1. Hero Section WOW
- Background video (necesită fișier video în `/public/hero-video.mp4`)
- Text animat cu motion blur
- Buton CTA cu efect glow

### 2. Diagnostic Live
- Animație outline mașină SVG
- Iconițe animate cu timeline
- Efect de scanare

### 3. Carduri Servicii 3D
- Animație tilt 3D la hover
- Efecte de glow și shine
- Navigare către pagini servicii

### 4. Secțiune De ce noi
- Animații pe scroll cu delay
- Iconițe minimaliste animate
- Bullet points care intră din lateral

### 5. Testimoniale Slider
- Auto-play smooth
- Navigare cu săgeți și dots
- Fundal cu gradient discret

### 6. Footer Premium
- Linie roșie accent în partea de sus
- Secțiuni bine distanțate
- Animații subtile

## 📝 Note importante

### Video Hero Section
Pentru ca hero section-ul să funcționeze complet, adaugă un fișier video în folderul `public/` cu numele `hero-video.mp4`. Dacă nu există video, se va afișa un gradient de fallback.

### Imagini Galerie
Imaginile din galerie folosesc momentan placeholder-uri de la Unsplash. Înlocuiește-le cu imagini reale din service în folderul `public/gallery/` și actualizează array-ul `images` din `app/galerie/page.tsx`.

### Formular Contact
Formularul de contact este funcțional din punct de vedere UI, dar necesită configurare backend pentru a trimite efectiv email-uri. Poți integra cu servicii precum:
- SendGrid
- Resend
- Nodemailer
- Formspree

## 🔧 Configurare suplimentară

### Variabile de mediu (opțional)
Creează un fișier `.env.local` pentru configurații:

```env
NEXT_PUBLIC_SITE_URL=https://autoservicemilitari.ro
```

## 📱 Optimizări

- ✅ SEO complet (metadata, OpenGraph, Schema.org)
- ✅ Responsive design
- ✅ Optimizare imagini (Next.js Image)
- ✅ Lazy loading
- ✅ Smooth scroll
- ✅ Accesibilitate (ARIA labels)

## 🚀 Deployment

Site-ul poate fi deployat pe:
- **Vercel** (recomandat pentru Next.js)
- **Netlify**
- **AWS Amplify**
- Orice platformă care suportă Next.js

### Vercel (Recomandat)

1. Instalează Vercel CLI: `npm i -g vercel`
2. Rulează: `vercel`
3. Urmează instrucțiunile

Sau conectează repository-ul GitHub direct pe [vercel.com](https://vercel.com).

## 📞 Contact

**Autoservice Militari**
- 📍 Strada Ion Manolescu 3, București 077042
- 📞 0724 191 168
- 🌐 [Facebook](https://www.facebook.com/p/Autoservice-Militari-100087515594377/)

## 📄 Licență

© 2024 Autoservice Militari. Toate drepturile rezervate.

