# 📚 API Express Sécurisée - Bibliothèque

API REST complète pour la gestion d'une bibliothèque avec authentification JWT, sécurité renforcée, et gestion de livres, auteurs et critiques.

## 🎯 Thématique

**Bibliothèque** : Gestion de livres, auteurs et critiques d'utilisateurs.

### Ressources

1. **Authors** (Auteurs) - CRUD complet
2. **Books** (Livres) - CRUD complet avec relations
3. **Reviews** (Critiques) - CRUD complet avec relations

## 🚀 Installation

### Prérequis

- Node.js (v18+)
- PostgreSQL (v14+)
- npm ou yarn

### Étapes

1. **Cloner le projet et installer les dépendances**

```bash
npm install
```

2. **Configurer la base de données**

Créez un fichier `.env` à la racine du projet :

```bash
cp .env.example .env
```

Éditez `.env` et configurez :

```env
DATABASE_URL="postgresql://user:password@localhost:5432/library_db?schema=public"
JWT_SECRET="votre-secret-jwt-super-securise-minimum-32-caracteres"
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

3. **Initialiser Prisma et créer la base de données**

```bash
# Générer le client Prisma
npm run prisma:generate

# Créer et appliquer les migrations
npm run prisma:migrate
```

4. **Démarrer le serveur**

```bash
# Mode développement (avec watch)
npm run dev

# Mode production
npm start
```

Le serveur démarre sur `http://localhost:3000`

## 📋 Endpoints

### Health Check

- `GET /api/status` - Vérification de l'état du serveur

### Authentification

- `POST /api/auth/register` - Inscription (retourne un token JWT)
- `POST /api/auth/login` - Connexion (retourne un token JWT)

### Authors (Auteurs)

- `GET /api/authors` - Liste paginée des auteurs (public)
- `GET /api/authors/:id` - Détails d'un auteur (public)
- `POST /api/authors` - Créer un auteur (ADMIN)
- `PUT /api/authors/:id` - Modifier un auteur (ADMIN)
- `DELETE /api/authors/:id` - Supprimer un auteur (ADMIN)

**Query parameters pour GET /api/authors :**
- `page` : Numéro de page (défaut: 1)
- `limit` : Nombre d'éléments par page (défaut: 10)
- `q` : Recherche (firstName, lastName, biography)
- `sortBy` : Champ de tri (défaut: lastName)
- `sortOrder` : Ordre (asc/desc, défaut: asc)

### Books (Livres)

- `GET /api/books` - Liste paginée des livres (public)
- `GET /api/books/:id` - Détails d'un livre avec critiques (public)
- `POST /api/books` - Créer un livre (ADMIN)
- `PUT /api/books/:id` - Modifier un livre (ADMIN)
- `DELETE /api/books/:id` - Supprimer un livre (ADMIN)

**Query parameters pour GET /api/books :**
- `page` : Numéro de page (défaut: 1)
- `limit` : Nombre d'éléments par page (défaut: 10)
- `q` : Recherche (title, description, isbn)
- `authorId` : Filtrer par auteur
- `sortBy` : Champ de tri (défaut: createdAt)
- `sortOrder` : Ordre (asc/desc, défaut: desc)

### Reviews (Critiques)

- `GET /api/reviews` - Liste paginée des critiques (public)
- `GET /api/reviews/:id` - Détails d'une critique (public)
- `POST /api/reviews` - Créer une critique (USER authentifié)
- `PUT /api/reviews/:id` - Modifier sa critique (propriétaire ou ADMIN)
- `DELETE /api/reviews/:id` - Supprimer sa critique (propriétaire ou ADMIN)

**Query parameters pour GET /api/reviews :**
- `page` : Numéro de page (défaut: 1)
- `limit` : Nombre d'éléments par page (défaut: 10)
- `bookId` : Filtrer par livre
- `userId` : Filtrer par utilisateur
- `minRating` : Note minimale (1-5)

## 🔐 Authentification

Toutes les routes protégées nécessitent un header `Authorization` :

```
Authorization: Bearer <token>
```

### Rôles

- **USER** : Peut créer/modifier/supprimer ses propres critiques
- **ADMIN** : Accès complet à toutes les ressources

## 📊 Schémas de données

### User

```json
{
  "id": "uuid",
  "email": "string (unique)",
  "password": "string (hashé avec bcrypt)",
  "role": "USER | ADMIN",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Author

```json
{
  "id": "uuid",
  "firstName": "string",
  "lastName": "string",
  "biography": "string (optionnel)",
  "birthDate": "datetime (optionnel)",
  "nationality": "string (optionnel)",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Book

```json
{
  "id": "uuid",
  "title": "string",
  "isbn": "string (unique, optionnel)",
  "description": "string (optionnel)",
  "publishedAt": "datetime (optionnel)",
  "pages": "integer (optionnel)",
  "language": "string (défaut: 'fr')",
  "authorId": "uuid (référence Author)",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Review

```json
{
  "id": "uuid",
  "rating": "integer (1-5)",
  "comment": "string (optionnel)",
  "userId": "uuid (référence User)",
  "bookId": "uuid (référence Book)",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

## 📝 Exemples de requêtes

### Inscription

```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "Password123"
}
```

### Créer un auteur (ADMIN)

```bash
POST /api/authors
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "firstName": "Victor",
  "lastName": "Hugo",
  "biography": "French poet, novelist, and dramatist",
  "birthDate": "1802-02-26",
  "nationality": "French"
}
```

### Créer un livre (ADMIN)

```bash
POST /api/books
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "title": "Les Misérables",
  "isbn": "9782070413046",
  "description": "A French historical novel",
  "publishedAt": "1862-04-03",
  "pages": 1463,
  "language": "fr",
  "authorId": "<author-uuid>"
}
```

### Créer une critique (USER)

```bash
POST /api/reviews
Authorization: Bearer <user-token>
Content-Type: application/json

{
  "rating": 5,
  "comment": "Excellent book!",
  "bookId": "<book-uuid>"
}
```

## 🧪 Tests avec Postman

Importez la collection `postman_collection.json` dans Postman.

La collection inclut :
- ✅ Tests d'authentification
- ✅ Tests de sécurité (401, 403, 429)
- ✅ Tests de validation (422)
- ✅ Tests CRUD complets
- ✅ Tests de pagination et filtrage

**Variables de collection :**
- `baseUrl` : http://localhost:3000/api
- `token` : Token utilisateur (auto-rempli après login)
- `adminToken` : Token admin (auto-rempli après login admin)

## 📦 Structure du projet

```
secure-library-api/
├── src/
│   ├── server.js              # Point d'entrée
│   ├── config/
│   │   ├── database.js        # Configuration Prisma
│   │   └── cors.js            # Configuration CORS
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── authorController.js
│   │   ├── bookController.js
│   │   └── reviewController.js
│   ├── middlewares/
│   │   ├── auth.js            # Middleware JWT
│   │   ├── roles.js           # Middleware RBAC
│   │   ├── rateLimiter.js     # Rate limiting
│   │   ├── errorHandler.js    # Gestion d'erreurs
│   │   └── notFound.js        # 404 handler
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── authorRoutes.js
│   │   ├── bookRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── index.js
│   └── validators/
│       ├── authValidator.js
│       ├── authorValidator.js
│       ├── bookValidator.js
│       └── reviewValidator.js
├── prisma/
│   └── schema.prisma          # Schéma de base de données
├── .env.example               # Exemple de configuration
├── postman_collection.json    # Collection Postman
├── README.md                  # Ce fichier
└── SECURITY.md                # Documentation sécurité
```

## 🔒 Codes HTTP

- `200` : Succès
- `201` : Ressource créée
- `204` : Succès sans contenu (DELETE)
- `400` : Requête invalide
- `401` : Non authentifié
- `403` : Accès interdit (rôle insuffisant)
- `404` : Ressource non trouvée
- `409` : Conflit (doublon)
- `422` : Erreur de validation
- `429` : Trop de requêtes (rate limit)
- `500` : Erreur serveur

## 📚 Technologies utilisées

- **Express.js** : Framework web
- **PostgreSQL** : Base de données relationnelle
- **Prisma** : ORM
- **JWT** : Authentification
- **bcrypt** : Hachage des mots de passe
- **express-validator** : Validation des données
- **Helmet** : Sécurité HTTP
- **CORS** : Gestion CORS
- **express-rate-limit** : Rate limiting
- **Morgan** : Logging HTTP

## 📖 Documentation complémentaire

Voir [SECURITY.md](./SECURITY.md) pour les détails de sécurité implémentés.

