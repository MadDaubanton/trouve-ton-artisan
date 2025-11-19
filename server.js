import express from 'express'; // Framework pour construire des applications web.
import nodemailer from 'nodemailer'; // Module pour l'envoi d'e-mails.
import cors from 'cors'; // Middleware pour gérer les requêtes Cross-Origin Resource Sharing.
import bodyParser from 'body-parser'; // Middleware pour analyser le corps des requêtes entrantes.

// Initialisation de l'application Express.
const app = express();
const port = 3001; // Port sur lequel le serveur écoutera.

// Configuration des middlewares.
app.use(cors({
    origin: '*' // Autorise toutes les origines à accéder à l'API (à des fins de développement).
}));
app.use(bodyParser.json()); // Analyse les requêtes entrantes avec un corps en JSON.

// Configuration du transporteur Nodemailer pour MailDev (serveur SMTP de développement).
const transporter = nodemailer.createTransport({
  host: 'localhost', // L'hôte du serveur SMTP (MailDev tourne en local).
  port: 1025, // Le port SMTP par défaut pour MailDev.
  secure: false, // Pas de connexion sécurisée (SSL/TLS) pour MailDev.
});

// Définition d'un point de terminaison d'API pour l'envoi d'e-mails.
app.post('/send-email', (req, res) => {
  // Extraction des données du corps de la requête.
  const { toEmail, name, email, message } = req.body;

  // Validation pour s'assurer que tous les champs requis sont présents.
  if (!toEmail || !name || !email || !message) {
    return res.status(400).send('Champs requis manquants.');
  }

  // Validation du format de l'adresse e-mail de l'expéditeur.
  const emailRegex = /^[\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).send(`Format de l'email invalide.`);
  }  

  // Options de l'e-mail à envoyer.
  const mailOptions = {
    from: `"${name}" <${email}>`, // L'expéditeur de l'e-mail.
    to: toEmail, // Le destinataire de l'e-mail.
    subject: `Nouveau message de ${name} via votre la plateforme Trouve Ton Artisan`, // Le sujet de l'e-mail.
    text: message // Le corps de l'e-mail en texte brut.
  };

  // Envoi de l'e-mail en utilisant le transporteur configuré.
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("Erreur lors de l'envoi de l'e-mail:", error);
      return res.status(500).send(`Erreur lors de l'envoi de l'e-mail.`);
    }
    console.log('E-mail envoyé: %s', info.messageId);
    res.status(200).send('E-mail envoyé avec succès !');
  });
});

// Démarrage du serveur et écoute des connexions entrantes sur le port spécifié.
app.listen(port, () => {
  console.log(`Le serveur est en cours d'exécution sur http://localhost:${port}`)
});
