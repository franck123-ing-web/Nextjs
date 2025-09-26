🔐 Authentification Sécurisée – Next.js
📌 Contexte

Ce projet a été réalisé dans le cadre d’un test technique.
Il s’agit de développer un système d’authentification complet et sécurisé basé sur Next.js, respectant les bonnes pratiques de sécurité modernes.

🚀 Fonctionnalités

✨ Gestion complète du cycle utilisateur :

🔑 Connexion (auth-login-v2)

🆕 Inscription (auth-signup-v2)

🔄 Réinitialisation du mot de passe (auth-forgot)

🔒 Sécurité et bonnes pratiques intégrées :

Hashage sécurisé des mots de passe avec bcrypt

Gestion des sessions via JWT

Middleware de protection des routes sensibles

Protection contre :

XSS (échappement des entrées utilisateur)

CSRF (tokens et validation sécurisée)

Injection SQL (requêtes paramétrées avec ORM / query builder)


🛠️ Stack Technique

Frontend & Backend : Next.js

Langage : JavaScript / TypeScript (si tu as utilisé TS)

Base de données : PostgreSQL (ou préciser MySQL/SQLite si différent)

Auth : JWT + bcrypt

UI : TailwindCSS + composants personnalisés
## 🔃 Run a development server

To start the development server, run:

```bash
npm run dev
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