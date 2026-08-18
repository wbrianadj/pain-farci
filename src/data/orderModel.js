// Modèle de données Commande
// {
//   id: string,
//   client: {
//     nom: string,
//     telephone: string,
//     whatsapp: string,
//   },
//   articles: [
//     {
//       id: string,
//       produitId: string,
//       nom: string,
//       prix: number,
//       quantite: number,
//       garnitures: [{ id, nom, supplement }],
//     }
//   ],
//   mode: 'livraison' | 'retrait',
//   adresse: {
//     quartier: string,
//     commune: string,
//     repere: string,
//   } | null,
//   statutCommande: 'nouvelle' | 'en_preparation' | 'prete' | 'livree',
//   horodatage: ISO string,
//   total: number (FCFA),
// }

export const STATUTS_COMMANDE = {
  NOUVELLE: 'nouvelle',
  EN_PREPARATION: 'en_preparation',
  PRETE: 'prete',
  LIVREE: 'livree',
};

export const MODES = {
  LIVRAISON: 'livraison',
  RETRAIT: 'retrait',
};

export const STATUT_LABELS = {
  [STATUTS_COMMANDE.NOUVELLE]: 'Nouvelle',
  [STATUTS_COMMANDE.EN_PREPARATION]: 'En préparation',
  [STATUTS_COMMANDE.PRETE]: 'Prête',
  [STATUTS_COMMANDE.LIVREE]: 'Livrée',
};

export const MODE_LABELS = {
  [MODES.LIVRAISON]: 'Livraison',
  [MODES.RETRAIT]: 'Retrait en magasin',
};

// Génère un ID de commande unique
export function generateOrderId() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `PF-${timestamp}${random}`;
}

// Calcule le total d'une commande
export function calculateTotal(articles) {
  return articles.reduce((sum, item) => {
    const garnituresPrice = item.garnitures.reduce(
      (gSum, g) => gSum + g.supplement,
      0
    );
    return sum + (item.prix + garnituresPrice) * item.quantite;
  }, 0);
}

// Crée une nouvelle commande
export function createOrder({ client, articles, mode, adresse }) {
  return {
    id: generateOrderId(),
    client,
    articles,
    mode,
    adresse: mode === MODES.LIVRAISON ? adresse : null,
    statutCommande: STATUTS_COMMANDE.NOUVELLE,
    horodatage: new Date().toISOString(),
    total: calculateTotal(articles),
  };
}