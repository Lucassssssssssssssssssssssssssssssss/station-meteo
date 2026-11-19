# Station Météo

*Lire ce document dans d'autres langues : [English 🇬🇧](README.md)*

Développé par des étudiants en 3ème année de BUT Informatique à Nevers :
- **Emmanuel LAROSE** - [@MIWOUB](https://github.com/MIWOUB)
- **Thomas GONZALEZ** - [@10emeDEV](https://github.com/10emeDEV)
- **Romain LECROT-GAULIER** - [@healthyromain](https://github.com/healthyromain)
- **Lucas MIDIERE** - [@Lucassssssssssssssssssssssssssssssss](https://github.com/Lucassssssssssssssssssssssssssssssss)

---

## Description

Le projet Station Météo est une plateforme IoT complète conçue pour mesurer, transmettre et visualiser des données télémétriques environnementales en temps réel. En s'appuyant sur une configuration matérielle simple, le projet se concentre principalement sur la mise en place d'une architecture logicielle moderne et robuste, englobant la programmation embarquée, le développement web fullstack, les interfaces mobiles cross-platform et l'infrastructure de données backend.

---

## Objectifs du projet

L'objectif de ce projet est de concevoir et d'exploiter un pipeline matériel et logiciel complet :
- **Partie embarquée & Capteurs :** Collecter les données télémétriques ambiantes (température, humidité, pression, etc.) à l'aide de microcontrôleurs Arduino et de capteurs
- **Infrastructure de données & Serveur :** Ingérer, stocker et traiter de manière sécurisée les données des capteurs via une base de données PostgreSQL unifiée et une API REST
- **Visualisation Web & Mobile :** Présenter les analyses météorologiques en temps réel et historiques sur une plateforme web ainsi que sur une application mobile native

---

## État du projet

**Statut actuel :** `En cours de développement`

---

## Ressources du projet

- **Suivi du projet :** [Trello](https://trello.com/b/2LUNSL4O/station-meteo) *(Suivi des tâches et de l'avancement)*
- **Documentation & Spécifications :** [Notes de cadrage Notion](https://www.notion.so/station-meteo-3d074ba65e0380748fcce7632a13ec26?source=copy_link) *(Cahier des charges, objectifs et besoins fonctionnels)*

---

## Architecture du Monorepo

Ce projet est géré sous forme de monorepo avec Turborepo et pnpm workspaces :

```text
apps/
├── nextjs/          # Application web Next.js App Router (Fullstack & Route Handlers API)
└── expo/            # Application mobile React Native propulsée par Expo & Expo Router
packages/
├── db/              # Schéma Drizzle ORM partagé, client PostgreSQL & migrations
├── validation/      # Schémas Zod partagés pour les routes API et la validation de formulaires
└── ui/              # Composants UI partagés stylisés avec NativeWind
```

---

## Stack technique

- **Gestion du Monorepo :** [Turborepo](https://turborepo.org/), [pnpm](https://pnpm.io/)
- **Framework Web & API :** [Next.js](https://nextjs.org/) (App Router, [TypeScript](https://www.typescriptlang.org/))
- **Framework Mobile :** [React Native](https://reactnative.dev/), [Expo](https://expo.dev/) ([Expo Router](https://docs.expo.dev/router/introduction/))
- **Base de données & ORM :** [PostgreSQL](https://www.postgresql.org/), [Drizzle ORM](https://orm.drizzle.team/)
- **Validation :** [Zod](https://zod.dev/)
- **Styling :** [Tailwind CSS](https://tailwindcss.com/), [NativeWind](https://www.nativewind.dev/)

---

## Démarrage

### Prérequis

- Node.js (v18+ recommandé)
- pnpm (v8+)

### Installation

1. Cloner le dépôt :
   ```powershell
   git clone https://github.com/Lucassssssssssssssssssssssssssssssss/station-meteo.git
   cd station-meteo
   ```

3. Installer les dépendances :
   ```powershell
   pnpm install
   ```

5. Lancer les serveurs de développement :
   ```powershell
   pnpm dev
   ```

---

## Contribution & Directives

Lisez notre fichier [CONTRIBUTING.fr.md](CONTRIBUTING.fr.md) pour obtenir tous les détails sur notre code de conduite, le workflow des branches et les normes des messages de commit.
