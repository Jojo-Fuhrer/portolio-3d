# Portfolio 3D Premium — Abdoulaye Serge DIALLO

Site portfolio haut de gamme avec esthétique **dark luxury** (bleu marine / accent ciel), éléments **Three.js** via React Three Fiber, interface en **français**.

## Prérequis

- Node.js 18+
- npm

## Installation

```bash
cd C:\Users\Lenovo\Projects\portfolio-3d
npm install
```

### Photo professionnelle

Copier la photo dans `public/assets/profile.png` :

```powershell
.\scripts\copy-photo.ps1
```

Ou manuellement depuis le fichier source indiqué dans le script.

## Lancer en développement

```bash
npm run dev
```

Ouvrir l’URL affichée (souvent `http://localhost:5173`).

## Build production

```bash
npm run build
npm run preview
```

## Structure

| Section | Contenu |
|---------|---------|
| Hero | Tagline, stats, carte 3D avec photo |
| À propos | Bio, modules ISI, langues |
| Expérience | Formation ISI + projets académiques |
| Compétences | Barres animées + orbites 3D |
| Projets | AfriTalent, Signature Chic, SafeKid |
| Formation | L1 Cybersécurité — Groupe ISI |
| Témoignage | Placeholder encadrant |
| Contact | Coordonnées + formulaire UI |

## Données CV

Toutes les données sont centralisées dans `src/data/cv.ts`. **Mettre à jour** email, téléphone et détails exacts dès réception du PDF `CV Finale.pdf` (non trouvé automatiquement lors du build).

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS
- @react-three/fiber + @react-three/drei + three
- Framer Motion
