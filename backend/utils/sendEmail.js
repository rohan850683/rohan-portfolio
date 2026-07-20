const nodemailer = require("nodemailer");

const getTransporter = () =>
  nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

const sendViaResend = async ({ to, subject, html }) => {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `Rohan Portfolio <onboarding@resend.dev>`,
      to,
      subject,
      html,
    }),
  });
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Resend error: ${errText}`);
  }
};

const sendEmail = async ({ to, subject, html }) => {
  if (process.env.USE_RESEND === "true") {
    return sendViaResend({ to, subject, html });
  }
  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Rohan's Portfolio" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};

// Notify Rohan of a new enquiry
const sendOwnerNotification = async (contact) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
      <h2 style="color:#10b981;">New Portfolio Enquiry</h2>
      <p><strong>Name:</strong> ${contact.fullName}</p>
      <p><strong>Email:</strong> ${contact.email}</p>
      <p><strong>Phone:</strong> ${contact.phone || "Not provided"}</p>
      <p><strong>Preferred contact:</strong> ${contact.preferredContact}</p>
      <p><strong>Subject:</strong> ${contact.subject}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap; background:#f4f4f4; padding:12px; border-radius:8px;">${contact.message}</p>
    </div>
  `;
  await sendEmail({ to: process.env.EMAIL_TO, subject: `New enquiry: ${contact.subject}`, html });
};

// Confirmation email to the sender
const sendConfirmationEmail = async (contact) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
      <h2 style="color:#10b981;">Thanks for reaching out, ${contact.fullName.split(" ")[0]}!</h2>
      <p>I've received your message and will get back to you as soon as possible, usually within 24-48 hours.</p>
      <p><strong>Your message:</strong></p>
      <p style="white-space:pre-wrap; background:#f4f4f4; padding:12px; border-radius:8px;">${contact.message}</p>
      <p>Best,<br/>Rohan</p>
    </div>
  `;
  await sendEmail({ to: contact.email, subject: "Thanks for contacting Rohan", html });
};

module.exports = { sendOwnerNotification, sendConfirmationEmail };
