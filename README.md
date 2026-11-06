# Weather Station

*Read this in other languages: [Français 🇫🇷](README.fr.md)*

Developed by 3rd-year BUT Computer Science students at Nevers :
- **Emmanuel LAROSE** - [@MIWOUB](https://github.com/MIWOUB)
- **Thomas GONZALEZ** - [@10emeDEV](https://github.com/10emeDEV)
- **Romain LECROT-GAULIER** - [@healthyromain](https://github.com/healthyromain)
- **Lucas MIDIERE** - [@Lucassssssssssssssssssssssssssssssss](https://github.com/Lucassssssssssssssssssssssssssssssss)

---

## Description

The Weather Station project is an end-to-end IoT platform designed to measure, transmit, and visualize real-time environmental telemetry data. By leveraging a lightweight physical setup, the project focuses heavily on building a robust, modern software architecture spanning embedded programming, fullstack web development, cross-platform mobile interfaces, and backend data infrastructure.

---

## Project Goals

The objective of this project is to design and operate a complete software and hardware pipeline :
- **Embedded & Sensors:** Collect ambient telemetry data (temperature, humidity, pressure, etc.) using Arduino microcontrollers and sensors
- **Data & Server Infrastructure:** Securely ingest, store, and process sensor data through a unified PostgreSQL database and REST API
- **Web & Mobile Visualization:** Present real-time and historical weather analytics on both a web platform and a native mobile application

---

## Project Status

**Current Status:** `Project Initialization`

---

## Project Resources

- **Project Board:** [Trello](https://trello.com/b/2LUNSL4O/station-meteo) *(Task tracking & sprint progress)*
- **Project Specifications:** [Notion Documentation](https://www.notion.so/station-meteo-3d074ba65e0380748fcce7632a13ec26?source=copy_link) *(Project charter, scope & functional requirements)*

---

## Monorepo Architecture

This project is managed as a monorepo using Turborepo and pnpm workspaces :

```text
apps/
├── nextjs/          # Next.js App Router (Fullstack Web App & REST API Route Handlers)
└── expo/            # React Native mobile app powered by Expo & Expo Router
packages/
├── db/              # Shared Drizzle ORM schemas, PostgreSQL client & migrations
├── validation/      # Shared Zod schemas for API routes and form validation
└── ui/              # Shared UI component library styled with NativeWind
```

---

## Tech Stack

- **Monorepo Management:** [Turborepo](https://turborepo.org/), [pnpm](https://pnpm.io/)
- **Web & API Framework:** [Next.js](https://nextjs.org/) (App Router, [TypeScript](https://www.typescriptlang.org/))
- **Mobile Framework:** [React Native](https://reactnative.dev/), [Expo](https://expo.dev/) ([Expo Router](https://docs.expo.dev/router/introduction/))
- **Database & ORM:** [PostgreSQL](https://www.postgresql.org/), [Drizzle ORM](https://orm.drizzle.team/)
- **Validation:** [Zod](https://zod.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/), [NativeWind](https://www.nativewind.dev/)

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- pnpm (v8+)

### Installation

1. Clone the repository:
   ```powershell
   git clone https://github.com/Lucassssssssssssssssssssssssssssssss/station-meteo.git
   cd station-meteo
   ```

3. Install dependencies:
   ```powershell
   pnpm install
   ```

5. Run development servers:
   ```powershell
   pnpm dev
   ```

---

## Contributing & Guidelines

Read our [CONTRIBUTING.md](CONTRIBUTING.md) file for details on our code of conduct, branching workflow, and commit message standards.
