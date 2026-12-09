# Cas de test · Panier ArtiShop

Règles de Nadia (PO) : quantité de 1 au stock (tajine de Safi : 250 MAD, stock 12) ; livraison selon la ville (Rabat 35 MAD), offerte dès 1 000 MAD après remise ; RAMADAN20 retire 20 %.

| ID | Objectif / Description | Données | Résultat attendu |
| --- | --- | --- | --- |
| TC01 | Quantité, limite basse invalide | Quantité 0, stock 12 | Une erreur `RangeError` : quantité entière positive requise |
| TC02 | Quantité, limite basse valide | Quantité 1, stock 12 | Quantité acceptée, aucune erreur |
| TC03 | Quantité, limite haute valide | Quantité 12, stock 12 | Quantité acceptée, aucune erreur |
| TC04 | Quantité, limite haute invalide | Quantité 13, stock 12 | Une erreur `RangeError` : stock insuffisant |
| TC05 | Livraison payante sous 1 000 MAD | 2 tajines à 250 MAD, Rabat | Sous-total 500 + livraison 35 = **535 MAD** |
| TC06 | Livraison offerte dès 1 000 MAD | 4 tajines à 250 MAD, Rabat | Total **1 000 MAD**, sans frais de livraison |
| TC07 | RAMADAN20 appliqué une seule fois | 2 tajines, Rabat, `RAMADAN20` saisi deux fois | 500 − 20 % + 35 = **435 MAD** |

## Emplacement des tests automatisés

- TC01 à TC04 : `verifierQuantite(quantite, stock)` dans `test/unit/panier.test.js`.
- TC05 à TC07 : `calculerTotal(lignes, options)` dans `test/unit/panier.test.js`.
- Paiement accepté et refusé : `test/unit/commande.test.js` avec des stubs Sinon.
