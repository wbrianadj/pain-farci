import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Stockage en mémoire (remplacer par PostgreSQL/Supabase en production)
const orders = new Map();

// ============================================
// Webhook CinetPay
// ============================================
app.post('/api/webhook/cinetpay', (req, res) => {
  const { cpm_trans_id, cpm_amount, cpm_currency, cpm_custom, cpm_result } = req.body;

  console.log('Webhook CinetPay reçu:', {
    cpm_trans_id,
    cpm_amount,
    cpm_currency,
    cpm_custom,
    cpm_result,
  });

  // Vérifier la signature (à implémenter avec le secret CinetPay)
  // const signature = req.headers['x-signature'];
  // if (!verifySignature(signature, req.body)) {
  //   return res.status(401).json({ error: 'Signature invalide' });
  // }

  // cpm_custom contient l'ID de commande
  const orderId = cpm_custom;
  const order = orders.get(orderId);

  if (!order) {
    return res.status(404).json({ error: 'Commande non trouvée' });
  }

  if (cpm_result === '00' || cpm_result === '000') {
    // Paiement réussi
    order.statutPaiement = 'paye';
    order.paiement = {
      transId: cpm_trans_id,
      montant: cpm_amount,
      devise: cpm_currency,
      date: new Date().toISOString(),
    };
    orders.set(orderId, order);
    console.log(`Commande ${orderId} marquée comme payée`);
  } else {
    console.log(`Paiement échoué pour la commande ${orderId}`);
  }

  // Répondre à CinetPay pour confirmer la réception
  res.json({ status: 'OK' });
});

// ============================================
// Webhook PayDunya
// ============================================
app.post('/api/webhook/paydunya', (req, res) => {
  const { token, status, amount, description, custom_data } = req.body;

  console.log('Webhook PayDunya reçu:', {
    token,
    status,
    amount,
    description,
    custom_data,
  });

  // Vérifier la signature (à implémenter avec le secret PayDunya)
  // const signature = req.headers['x-signature'];
  // if (!verifySignature(signature, req.body)) {
  //   return res.status(401).json({ error: 'Signature invalide' });
  // }

  const orderId = custom_data?.order_id;
  const order = orders.get(orderId);

  if (!order) {
    return res.status(404).json({ error: 'Commande non trouvée' });
  }

  if (status === 'completed') {
    order.statutPaiement = 'paye';
    order.paiement = {
      token,
      montant: amount,
      date: new Date().toISOString(),
    };
    orders.set(orderId, order);
    console.log(`Commande ${orderId} marquée comme payée`);
  }

  res.json({ status: 'OK' });
});

// ============================================
// API pour enregistrer une commande (utilisé par le frontend)
// ============================================
app.post('/api/orders', (req, res) => {
  const order = req.body;
  orders.set(order.id, order);
  console.log(`Commande ${order.id} enregistrée`);
  res.status(201).json({ success: true, orderId: order.id });
});

// ============================================
// API pour vérifier le statut d'une commande
// ============================================
app.get('/api/orders/:id', (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Commande non trouvée' });
  }
  res.json(order);
});

// ============================================
// API pour mettre à jour le statut d'une commande
// ============================================
app.patch('/api/orders/:id', (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Commande non trouvée' });
  }
  const { statutCommande, statutPaiement } = req.body;
  if (statutCommande) order.statutCommande = statutCommande;
  if (statutPaiement) order.statutPaiement = statutPaiement;
  orders.set(req.params.id, order);
  res.json(order);
});

app.listen(PORT, () => {
  console.log(`Serveur PAINFARCI 225 démarré sur le port ${PORT}`);
  console.log(`Webhooks disponibles:`);
  console.log(`  - CinetPay: http://localhost:${PORT}/api/webhook/cinetpay`);
  console.log(`  - PayDunya: http://localhost:${PORT}/api/webhook/paydunya`);
});