const nodemailer = require('nodemailer');
const env = require('../config/env');

let transporter = null;

if (env.smtp.user && env.smtp.pass) {
  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });
}

const sendEmail = async ({ to, subject, html, text }) => {
  if (!transporter) {
    console.log(`[Email Fallback] To: ${to} | Subject: ${subject}`);
    return { mocked: true };
  }
  return transporter.sendMail({
    from: env.smtp.from,
    to,
    subject,
    html,
    text,
  });
};

module.exports = { sendEmail };
