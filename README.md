# PAINFARCI 225 — La gourmandise bien garnie !

Site de commande en ligne pour PAINFARCI 225 : pains farcis, livraison ou retrait, commande via WhatsApp.

## Fonctionnalités

### 🛒 Catalogue produits
- **Modèle de données `Produit`** : nom, description, prix (FCFA), image, disponible
- **Modèle `OptionGarniture`** : variantes (thon, œuf, poisson, sauce...) avec supplément de prix
- **Page catalogue** : liste des produits avec image, prix, sélecteur de quantité et de garniture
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

### 🎨 Palette PAINFARCI 225

| Usage | Couleur | Code |
|---|---|---|
| Couleur principale | Orange vif | `#F5821F` |
| Couleur secondaire | Rouge brique | `#8B2E1F` |
| Texte foncé | Brun foncé | `#3D2314` |
| Fond | Blanc cassé | `#FAFAF7` |

## Configuration

Modifiez le fichier `src/config.js` pour configurer le numéro WhatsApp de l'admin :

```js
export const CONFIG = {
  // Numéro WhatsApp de l'admin au format international SANS + ni espaces
  ADMIN_WHATSAPP: '2250707070707',
};
```

## Installation

```bash
npm install
npm run dev
```

## Structure du projet

```
src/
├── components/
│   ├── ui/              # Composants shadcn/ui (Button, Card, Badge, Input, Select, Modal, Toast)
│   ├── Header.jsx       # Header avec logo et panier
│   ├── Hero.jsx         # Section hero
│   ├── Catalogue.jsx    # Grille des produits
│   ├── ProductCard.jsx  # Carte produit avec sélecteur quantité/garniture
│   ├── CartDrawer.jsx   # Panier (drawer latéral)
│   ├── Checkout.jsx     # Tunnel de commande (récap, infos, confirmation WhatsApp)
│   └── Footer.jsx
├── context/
│   └── CartContext.jsx  # Panier persistant (localStorage)
├── data/
│   ├── products.js      # Catalogue produits
│   └── orderModel.js    # Modèle Commande + constantes
├── lib/
│   ├── utils.js         # Utilitaire cn()
│   └── whatsapp.js      # Génération du message WhatsApp
├── config.js            # Configuration (numéro admin WhatsApp)
├── App.jsx
├── main.jsx
└── index.css