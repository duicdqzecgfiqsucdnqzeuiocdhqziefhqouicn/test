# RateMyClass - Application de notation style Tinder

## Vue d'ensemble
Application web interactive permettant de noter des personnes (camarades de classe) selon 4 critères : Apparence, Humour, Intelligence et Personnalité. Interface inspirée de Tinder avec système de swipe et classement.

## Architecture
- **Frontend**: React + TypeScript + Tailwind CSS + Framer Motion
- **Backend**: Express.js avec stockage en mémoire
- **Composants UI**: Shadcn/ui

## Structure du projet
```
client/src/
├── pages/
│   ├── home.tsx       # Interface de swipe et notation
│   └── leaderboard.tsx # Classement et statistiques
├── App.tsx            # Routeur principal
shared/
├── schema.ts          # Types et données (39 personnes)
server/
├── routes.ts          # API endpoints
├── storage.ts         # Stockage en mémoire
```

## API Endpoints
- `GET /api/leaderboard` - Récupère le classement avec scores moyens
- `POST /api/ratings` - Soumet une nouvelle notation

## Fonctionnalités
- Swipe pour passer ou noter les personnes
- Notation de 1 à 10 sur 4 critères
- Commentaires optionnels
- Classement par catégorie (Général, Apparence, Humour, Intelligence, Personnalité)
- Badge VIP pour certaines personnes
- Podium pour le top 3

## Déploiement sur Render

### Fichiers à télécharger sur GitHub
1. Téléchargez tout le projet depuis Replit
2. Créez un repository GitHub
3. Poussez tous les fichiers

### Configuration Render
1. Connectez votre GitHub à Render
2. Créez un "Web Service"
3. Configurez:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment**: Node
