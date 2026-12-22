# Restaurant „Schmuggler“ — Norderney (Website Redesign)

Modernes, barrierearmes und blitzschnelles Redesign für das maritime Insel-Restaurant **Schmuggler** im Birkenweg 24 auf Norderney (seit 1973).

## Highlights
- **Authentische Fotografie & Markenidentität**: Alle Gastraum-, Spezialitäten-, Terrassen- und Crew-Fotos stammen direkt vom Restaurant und sind lokal optimiert gebündelt (kein Mixed Content, keine defekten Hotlinks).
- **Interaktive Kombüse (Speisekarte)**: Alle Kategorien mit Live-Suche, Ernährungsfiltern (Fisch, Vegetarisch, Vegan, Haus-Spezialität) sowie Nachhaltigkeits- und Allergen-Hinweisen.
- **Live-Küchenstatus**: Zeigt in Echtzeit (Zeitzone `Europe/Berlin`) an, ob die Kombüse gerade geöffnet ist — inklusive offizieller Saison-, Feiertags- und Betriebsruhe-Hinweise.
- **Die Mannschaft & Galerie**: Nautische Crew-Vorstellung und kuratierte Fotogalerie mit tastaturbedienbarer Lightbox.
- **Schmuggler-Gutschein Vorschau**: Interaktive Betragsauswahl mit direktem Link zum offiziellen Gutschein-Shop.
- **DSGVO-freundliche 2-Klick-Karte**: Google Maps wird erst nach aktivem Klick geladen — ganz ohne störendes Cookie-Overlay.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

## Produktions-Build & GitHub Pages

```bash
npm run build
```

Das Projekt verwendet `base: './'` in `vite.config.ts` sowie einen fertigen GitHub-Actions-Workflow (`.github/workflows/deploy.yml`) für automatisches Deployment auf GitHub Pages bei jedem Push auf `main`.
