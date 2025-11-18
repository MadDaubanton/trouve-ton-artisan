// In server.js

// Use 'import' instead of 'require'
import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const port = 3001;

// Middleware
app.use(cors({
    origin: '*' // Allow all origins
}));
app.use(bodyParser.json());

// Nodemailer transporter setup for MailDev
const transporter = nodemailer.createTransport({
  host: 'localhost',
  port: 1025, // Default MailDev SMTP port
  secure: false, 
});

// API Endpoint to send email
app.post('/send-email', (req, res) => {
  const { toEmail, name, email, message } = req.body;

  if (!toEmail || !name || !email || !message) {
    return res.status(400).send('Missing required fields.');
  }

    // Add this block to validate the email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).send('Format de l\'email invalide.');
    }  

  // Use backticks (`) for template literals
  const mailOptions = {
    from: `"${name}" <${email}>`,
    to: toEmail,
    subject: `Nouveau message de ${name} via votre la plateforme Trouve Ton Artisan`,
    text: message,
    html: `<p>Vous avez reçu un nouveau message de :</p>
           <p><b>Nom:</b> ${name}</p>
           <p><b>Email:</b> ${email}</p>
           <p><b>Message:</b></p>
           <p>${message}</p>`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      return res.status(500).send('Failed to send email.');
    }
    console.log('Message sent: %s', info.messageId);
    res.status(200).send('Email sent successfully.');
  });
});

app.listen(port, () => {
  // Use backticks (`) here too
  console.log(`Server listening at http://localhost:${port}`);
});
