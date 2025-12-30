# QR Code Generator

Une application web moderne et responsive pour générer des codes QR, construite avec Next.js 14, TypeScript et Tailwind CSS.

## 🚀 Fonctionnalités

- Interface moderne style SaaS avec Tailwind CSS
- Génération instantanée de codes QR
- Support pour texte et URLs
- Téléchargement du QR code en format PNG
- Validation des champs de saisie
- Design responsive et dark mode

## 🛠️ Technologies

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **QR Code**: qrcode.react

## 📦 Installation

```bash
npm install
```

## 🏃 Développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🏗️ Build

```bash
npm run build
npm start
```

## 🚢 Déploiement sur Vercel

1. Poussez votre code sur GitHub
2. Connectez votre repository à Vercel
3. Vercel détectera automatiquement Next.js et configurera le projet
4. Votre application sera déployée automatiquement !

Ou utilisez la CLI Vercel :

```bash
npm i -g vercel
vercel
```

## 📝 Notes

- L'application utilise des composants client React pour la gestion de l'état
- La validation vérifie que le champ n'est pas vide avant de générer
- Le téléchargement convertit le SVG en PNG pour une meilleure compatibilité

