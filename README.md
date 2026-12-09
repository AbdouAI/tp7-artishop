# ArtiShop

Boutique en ligne de produits artisanaux marocains. Projet fil rouge du cours DevOps.

## Prérequis

- Node.js 18 ou plus récent
- GNU Make 4.x
- Git

## Installation et lancement

```bash
make install
make start
```

Puis ouvrir http://localhost:3000 dans le navigateur. Le port peut être changé avec `make start PORT=4000`.

## Tests automatisés

```bash
make test-unit         # tests unitaires du panier et de la commande
make test-integration  # tests d'intégration de l'API
make test              # tous les tests
make coverage          # couverture des modules métier panier.js et commande.js
```

Les tests utilisent Mocha, Chai et Sinon. Supertest vérifie l'API Express ; les stubs Sinon remplacent la passerelle de paiement pour que les tests soient rapides et déterministes.

## Kata TDD : correction de RAMADAN20

Le test TC07 vérifie que le même code promotionnel ne peut pas être appliqué deux fois à une commande. Le correctif déduplique les codes avec `new Set(codes)`. Le seuil de livraison gratuite est nommé `SEUIL_LIVRAISON_GRATUITE`.

L'historique Git doit montrer les trois étapes du kata :

1. **RED** : ajout du test TC07 alors que le bug est présent (500 MAD avec deux remises de 20 %, puis 35 MAD de livraison = 355 MAD au lieu de 435 MAD).
2. **GREEN** : déduplication des codes promotionnels ; le test passe à 435 MAD.
3. **REFACTOR** : remplacement du nombre magique `1000` par `SEUIL_LIVRAISON_GRATUITE`.

## Création de l'archive

```bash
make package
```

La cible `package` dépend de `test` : si un test échoue, l'archive n'est pas créée. L'archive est générée dans `dist/`.

## API

| Méthode | Route | Description |
|---|---|---|
| GET | `/health` | Vérifie que l'application répond |
| GET | `/api/products` | Liste le catalogue (`?category=Poterie` pour filtrer) |
| GET | `/api/products/:id` | Détail d'un produit |
| GET | `/api/cart` | Contenu du panier et total |
| POST | `/api/cart` | Ajoute un produit : `{ "productId": 1, "quantity": 2 }` |
| DELETE | `/api/cart/:productId` | Retire un produit du panier |
| GET | `/api/delivery?city=Rabat` | Frais de livraison pour une ville |
| POST | `/api/cart/total` | Calcule le total : `{ "city": "Rabat", "codes": ["RAMADAN20"] }` |
| POST | `/api/orders` | Passe commande et déclenche le paiement simulé |
