// Modèle de données Produit
// {
//   id: string,
//   nom: string,
//   description: string,
//   prix: number (FCFA),
//   image: string,
//   disponible: boolean,
//   categorie: 'pain-farci' | 'bombe' | 'jus',
//   variantes: [{ id, nom, prix }] | null
// }

export const produits = [
  // ============ PAINS FARCIS ============
  {
    id: 'pain-farci-saucisson',
    nom: 'Pain Farci Saucisson',
    description: 'Pain farci au saucisson (poulet) + fromage fondant.',
    prix: 500,
    image: '/images/pain farci.jpg',
    disponible: true,
    categorie: 'pain-farci',
    variantes: null,
  },
  {
    id: 'pain-farci-viande',
    nom: 'Pain Farci Viande',
    description: 'Pain farci à la viande + fromage fondant.',
    prix: 500,
    image: '/images/pain farci.jpg',
    disponible: true,
    categorie: 'pain-farci',
    variantes: null,
  },
  {
    id: 'pain-farci-poulet',
    nom: 'Pain Farci Poulet',
    description: 'Pain farci au poulet + fromage fondant.',
    prix: 1000,
    image: '/images/pain farci.jpg',
    disponible: true,
    categorie: 'pain-farci',
    variantes: null,
  },

  // ============ BOMBE AU FROMAGE ============
  {
    id: 'bombe-fromage',
    nom: 'Bombe au Fromage',
    description: 'Notre spécialité : une bombe croustillante garnie de fromage fondant.',
    prix: 1000,
    image: '/images/Bombe au fromage.jpg',
    disponible: true,
    categorie: 'bombe',
    variantes: null,
  },

  // ============ JUS (ACCOMPAGNEMENTS) ============
  {
    id: 'jus-menthe-lait',
    nom: 'Jus Menthe au Lait',
    description: 'Rafraîchissant jus à la menthe et au lait.',
    prix: 300,
    image: '/images/lait au menthe.jpg',
    disponible: true,
    categorie: 'jus',
    variantes: null,
  },
  {
    id: 'jus-bissap',
    nom: 'Jus Bissap',
    description: 'Jus d\'hibiscus traditionnel, sucré et rafraîchissant.',
    prix: 300,
    image: '/images/Bissap.jpg',
    disponible: true,
    categorie: 'jus',
    variantes: null,
  },
  {
    id: 'jus-lait',
    nom: 'Jus Lait',
    description: 'Lait frais et onctueux.',
    prix: 500,
    image: '/images/Lait.jpg',
    disponible: true,
    categorie: 'jus',
    variantes: null,
  },
];