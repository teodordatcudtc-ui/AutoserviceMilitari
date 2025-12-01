# Instrucțiuni pentru adăugarea pozei în Hero

## Cum să adaugi poza ta în hero-ul paginii principale

### Pasul 1: Pregătește poza
- Poza trebuie să fie în format JPG, PNG sau WebP
- Dimensiuni recomandate: minim 1200x900px (raport 4:3)
- Numele fișierului: `hero-service.jpg` (sau `.png` dacă e PNG)

### Pasul 2: Adaugă poza în proiect
1. Deschide folderul `public/` din proiect
2. Copiază poza ta în acest folder
3. Asigură-te că numele fișierului este exact: `hero-service.jpg`

**Structura ar trebui să fie:**
```
autoservice-militari/
├── public/
│   └── hero-service.jpg  ← poza ta aici
├── app/
├── components/
└── ...
```

### Pasul 3: Verifică codul
Poza este deja configurată în `components/HeroSection.tsx` la linia ~118:
```tsx
<Image
  src="/hero-service.jpg"
  alt="Service Auto - Autoservice Militari"
  fill
  className="object-cover"
  priority
/>
```

### Pasul 4: Testează
1. Rulează `npm run dev`
2. Deschide pagina principală
3. Poza ta ar trebui să apară în hero section

## Note importante:
- Dacă folosești alt nume de fișier, schimbă `hero-service.jpg` cu numele tău în `components/HeroSection.tsx`
- Dacă poza e PNG, schimbă extensia: `hero-service.png`
- Poza va fi optimizată automat de Next.js
- Asigură-te că poza are dimensiuni rezonabile (max 2-3MB) pentru performanță

## Dacă vrei să folosești alt nume:
1. Pune poza în `public/` cu numele dorit (ex: `service-auto.jpg`)
2. Deschide `components/HeroSection.tsx`
3. Găsește linia cu `src="/hero-service.jpg"`
4. Schimbă la `src="/service-auto.jpg"` (sau numele tău)

