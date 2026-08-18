import { CONFIG } from '../config';

/**
 * Formate un prix en FCFA
 */
export function formatPrix(prix) {
  return `${prix.toLocaleString('fr-FR')} F`;
}

/**
 * Construit le message WhatsApp récapitulatif de la commande
 */
export function construireMessageWhatsApp({ panier, client, mode, total }) {
  const lignes = panier
    .map((item) => {
      const garnitures =
        item.garnitures && item.garnitures.length > 0
          ? ` (${item.garnitures.map((g) => g.nom).join(', ')})`
          : '';
      const prixUnitaire = item.prix + item.garnitures.reduce(
        (sum, g) => sum + g.supplement,
        0
      );
      return `• ${item.quantite} × ${item.nom}${garnitures} — ${formatPrix(
        prixUnitaire * item.quantite
      )}`;
    })
    .join('\n');

  const modeTexte = mode === 'livraison' ? '🚗 Livraison' : '🏪 Retrait en magasin';

  const message = [
    '👋 *Bonjour PAIN FARCI 225 !*',
    '',
    '🛒 *NOUVELLE COMMANDE*',
    '',
    `📦 *Articles :*`,
    lignes,
    '',
    `💰 *Total :* ${formatPrix(total)}`,
    '',
    `📍 *Mode :* ${modeTexte}`,
  ];

  if (mode === 'livraison') {
    message.push(
      '',
      `🚚 *Adresse de livraison :*`,
      `🏙️ Commune : ${client.commune}`,
      `🏘️ Quartier : ${client.quartier}`,
      client.repere ? `📍 Repère : ${client.repere}` : ''
    );
  } else {
    message.push('', '🏪 Je viens récupérer ma commande en magasin.');
  }

  message.push(
    '',
    `👤 *Nom :* ${client.nom}`,
    `📞 *Téléphone :* ${client.telephone}`,
    client.whatsapp ? `💬 *WhatsApp :* ${client.whatsapp}` : ''
  );

  return message.filter((ligne) => ligne !== '').join('\n');
}

/**
 * Génère le lien WhatsApp avec le message pré-rempli
 */
export function genererLienWhatsApp({ panier, client, mode, total }) {
  const message = construireMessageWhatsApp({ panier, client, mode, total });
  return `https://wa.me/${CONFIG.ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
}