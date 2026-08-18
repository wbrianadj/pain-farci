// Modèle de données Produit
// {
//   id: string,
//   nom: string,
//   description: string,
//   prix: number (FCFA),
//   image: string,
//   disponible: boolean,
//   categorie: 'pain-farci' | 'bombe' | 'jus',
//   options: [
//     {
//       id: string,
//       nom: string,
//       type: 'choix-unique' | 'inclus',
//       obligatoire: boolean,
//       valeurs: [{ id, nom, supplement }]
//       // pour type 'inclus' : valeurs = [{ id, nom, supplement }] avec une seule valeur
//     }
//   ]
// }

export const produits = [
  // ============ PAIN FARCI (UNIQUE avec options) ============
  {
    id: 'pain-farci',
    nom: 'Pain Farci',
    description:
      'Notre pain farci garni de viande ou saucisson (poulet) + fromage fondant. Ajoutez du poulet en supplément !',
    prix: 500,
    image: '/images/pain farci.jpg',
    disponible: true,
    categorie: 'pain-farci',
    options: [
      {
        id: 'garniture',
        nom: 'Choisissez la garniture',
        type: 'choix-unique',
        obligatoire: true,
        valeurs: [
          { id: 'viande', nom: 'Viande', supplement: 0 },
          { id: 'saucisson', nom: 'Saucisson (poulet)', supplement: 0 },
          { id: 'poulet', nom: 'Poulet', supplement: 500 },
        ],
      },
      {
        id: 'fromage',
        nom: 'Fromage',
        type: 'inclus',
        obligatoire: true,
        valeurs: [{ id: 'fromage', nom: 'Fromage', supplement: 0 }],
      },
      {
        id: 'piment',
        nom: 'Piment (complément gratuit)',
        type: 'choix-unique',
        obligatoire: true,
        valeurs: [
          { id: 'sans-piment', nom: 'Sans piment', supplement: 0 },
          { id: 'avec-piment', nom: 'Avec piment', supplement: 0 },
        ],
      },
    ],
  },

  // ============ BOMBE AU FROMAGE ============
  {
    id: 'bombe-fromage',
    nom: 'Bombe au Fromage',
    description:
      'Notre spécialité : une bombe croustillante garnie de fromage fondant.',
    prix: 1000,
    image: '/images/Bombe au fromage.jpg',
    disponible: true,
    categorie: 'bombe',
    options: [],
    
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
    options: [],
  },
  {
    id: 'jus-bissap',
    nom: 'Jus Bissap',
    description: "Jus d'hibiscus traditionnel, sucré et rafraîchissant.",
    prix: 300,
    image: '/images/Bissap.jpg',
    disponible: true,
    categorie: 'jus',
    options: [],
  },
  {
    id: 'jus-lait',
    nom: 'Jus Lait',
    description: 'Lait frais et onctueux.',
    prix: 500,
    image: '/images/Lait.jpg',
    disponible: true,
    categorie: 'jus',
    options: [],
  },
];