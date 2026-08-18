# PAINFARCI 225 — La gourmandise bien garnie !

Site de commande en ligne pour PAINFARCI 225 : pains farcis, livraison ou retrait, commande via WhatsApp.

## Fonctionnalités

### 🛒 Catalogue produits
- **Modèle de données `Produit`** : nom, description, prix (FCFA), image, disponible, options
- **Modèle `Option`** : choix unique (garniture, piment) ou inclus (fromage) avec supplément de prix
- **Pain Farci (1 seul produit)** :
  - Garniture **Viande** (+0 F) → 500 F
  - Garniture **Saucisson (poulet)** (+0 F) → 500 F
  - Garniture **Poulet** (+500 F) → 1000 F
  - **Fromage inclus obligatoirement**
  - **Piment** : avec ou sans (offert)
- **Bombe au Fromage** : 1000 F
- **Jus** : Menthe au Lait (300 F), Bissap (300 F), Lait (500 F)
- **Page catalogue** : liste des produits avec image, prix, options et quantité
- **Panier persistant** (Context React + localStorage) : ajout, suppression, modification de quantité

### 💬 Commande via WhatsApp
- **Récapitulatif de commande** : liste des articles, total en FCFA
- **Choix du mode de récupération** : Livraison ou Retrait en magasin
- **Si Livraison** :
  - Formulaire adresse structuré (commune, quartier, repère)
  - Numéro WhatsApp du client (obligatoire pour être recontacté)
- **Si Retrait en magasin** : confirmation directe
- **Message WhatsApp pré-rempli** avec tous les détails de la commande :
  - Articles commandés avec quantités et garnitures
  - Total en FCFA
  - Mode de récupération (livraison/retrait)
  - Adresse de livraison si concerné
  - Coordonnées du client
- **Redirection automatique** vers WhatsApp avec le message prêt à envoyer

