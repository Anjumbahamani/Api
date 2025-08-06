const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Email Transporter Setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
});

// API Endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

const mailOptions = {
  from: `"${name}" <${process.env.MAIL_USER}>`,
  to: process.env.MAIL_RECEIVER,
  cc: 'csi1@skyexpress-shipping.com', 
  replyTo: email,
  subject: `SkyExpress Website Inquiry: ${subject}`,
  html: `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
    <div style="background-color: #002f87; color: white; padding: 20px; text-align: center;">
      <h2 style="margin: 0;">New Inquiry – Sky Express Shipping</h2>
    </div>
    <div style="padding: 20px; background-color: #ffffff;">
      <p style="margin: 0 0 15px;"><strong>Name:</strong> ${name}</p>
      <p style="margin: 0 0 15px;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      <p style="margin: 0 0 15px;"><strong>Subject:</strong> ${subject}</p>
      <p style="margin: 0 0 10px;"><strong>Message:</strong></p>
      <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #002f87; margin-bottom: 20px; white-space: pre-line;">
        ${message}
      </div>
      <p style="font-size: 13px; color: #999;">This message was sent from the contact form on your website.</p>
    </div>
    <div style="background-color: #f1f1f1; padding: 10px 20px; text-align: center; font-size: 12px; color: #666;">
      © ${new Date().getFullYear()} Sky Express Shipping. All rights reserved.
    </div>
  </div>
`

};



  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Email error:', error);
    return res.status(500).json({ error: 'Email sending failed.' });
  }
});

// Server Start
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
