const nodemailer = require("nodemailer");

// Aucun identifiant dans le code : ils sont lus dans les variables d'environnement.
const { EMAIL_USER, EMAIL_PASS, EMAIL_TO } = process.env;

if (!EMAIL_USER || !EMAIL_PASS) {
  console.error("Définissez EMAIL_USER et EMAIL_PASS (mot de passe d'application).");
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: EMAIL_USER, pass: EMAIL_PASS },
});

transporter.sendMail(
  {
    from: EMAIL_USER,
    to: EMAIL_TO || EMAIL_USER,
    subject: "Test Nodemailer",
    text: "Email envoyé avec Node.js.",
  },
  (err, info) => {
    if (err) return console.error(err);
    console.log("Email envoyé : " + info.response);
  }
);
