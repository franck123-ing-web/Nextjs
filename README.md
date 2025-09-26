# Xpulse - Multipurpose Next.js Admin and Webapp UI Kit

[![cssninja-discord](https://img.shields.io/discord/785473098069311510?label=join%20us%20on%20discord&color=6944EC)](https://go.cssninja.io/discord)

## ▶️ Getting started

First of all, Thank you so much for purchasing this template and for being our loyal customer. You are awesome! You are entitled to get free lifetime updates to this product and support from the cssninjaStudio team directly. **Xpulse** is a product built by [cssninjaStudio](https://cssninja.io/) and [Digisquad](https://digisquad.io/).

### Prerequisites

1. A recent web browser (Chrome, Edge, Firefox, ...)
2. [Node.js LTS](https://nodejs.org/en/) _(> 18 with pnpm > 8)_ installed
3. Knowledge with [Typescript](https://github.com/microsoft/typescript) _(should not be installed globally)_
4. Knowledge with [Tailwind CSS](https://tailwindcss.com/)
5. (recommended) [VSCode](https://code.visualstudio.com/)

#### Install Node.js

1. Check if you already have Node.js installed. Run this command in your terminal:

```bash
node -v
```

If node is not installed on your machine, you can go to the official nodejs.org website, and choose the version depending on your operating system:

- <a href="https://nodejs.org/en/download/" target="_blank">Install Node.js and npm on Windows, Linux or Mac OSX</a>
- <a href="https://github.com/nvm-sh/nvm" target="_blank">Or, install Node Version Manager to quickly install and use different versions of Node.js</a>

2. Enable pnpm with corepack

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

> _corepack is installed with node from **v16.13.x**, if your version is below, install it with: `npm install -g corepack`_

To setup the template and start installing project dependencies, run:

```bash
pnpm install
```

> **Note:** This will install depenencies form all packages that matches with `pnpm-workspace.yaml`. If you need to clear all `node_modules`, you can use `pnpm clear:all` command.

## 🔃 Run a development server

To start the development server, run:

```bash
pnpm dev
```

This will run the `dev` script from the `package.json` file.

> Access the Xpulse frontend in your browser at [http://localhost:3000/](http://localhost:3000/)

## 💡 What to do next ?


## 🚀 Tester le projet avec Docker

Vous pouvez lancer l’application dans un conteneur Docker pour faciliter les tests et le partage :

### Docker
```bash
docker build -t nextjsui .
docker run -p 3000:3000 nextjsui
```
L’application sera accessible sur [http://localhost:3000](http://localhost:3000)

### Docker Compose
```bash
docker compose up --build
```
Cela utilise le fichier `docker-compose.yml` pour lancer le service automatiquement.

---
Notre online documentation est une excellente ressource pour apprendre à utiliser Xpulse.
Nous essayons de la garder à jour, vous y trouverez les dernières informations.

- [Accéder à la documentation en ligne](https://docs.cssninja.io/xpulse)

> Nous avons aussi une communauté Discord où vous pouvez poser vos questions et partager votre travail : [discord community](https://go.cssninja.io/discord)

---

## Sécurité et choix d'implémentation

### Authentification
- Flux complet : inscription, connexion, réinitialisation du mot de passe.
- Les mots de passe sont hachés côté serveur avec bcryptjs (12 rounds).
- Les sessions sont gérées par JWT, stocké côté client (localStorage).
- Les endpoints critiques vérifient la présence et la validité du JWT.

### Bonnes pratiques appliquées
- Validation stricte des entrées côté serveur (type, format, longueur minimale, regex email).
- Vérification du type de contenu (application/json) pour toutes les routes API.
- Protection contre XSS : aucune donnée utilisateur n'est injectée dans le DOM sans validation côté client.
- Protection contre CSRF : les routes API n'acceptent que les requêtes POST avec le bon Content-Type et validation du JWT pour les endpoints sensibles.
- Pas de stockage de mot de passe en clair, ni d'exposition d'informations sensibles dans les réponses API.

### Endpoint protégé
- Exemple : `/api/protected/profile` accessible uniquement avec un JWT valide dans le header Authorization (Bearer).
- Retourne les informations de profil de l'utilisateur authentifié.

### Limitations
- Les utilisateurs sont stockés en mémoire (array JS) pour la démonstration. Utiliser une base de données en production.
- Pour une sécurité renforcée en production : utiliser httpOnly cookies pour le JWT, ajouter un rate limiting, et intégrer un vrai système d'email pour la réinitialisation.

---