import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import validator from 'validator';
import Contact from '../models/Contact.js';

/**
 * Escapes HTML special characters to prevent HTML injection in email notifications.
 */
const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/**
 * Sends a notification email via Nodemailer when SMTP credentials are configured.
 * Returns true if email was dispatched, false if SMTP is unconfigured or delivery failed.
 */
const sendNotificationEmail = async ({ fullName, email, subject, message }) => {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    MAIL_FROM,
    SENDER_EMAIL,
    CONTACT_RECEIVER_EMAIL,
  } = process.env;

  if (!SMTP_USER || !SMTP_PASS) {
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.gmail.com',
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === 'true',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const fromEmail = MAIL_FROM || SENDER_EMAIL || SMTP_USER;
  const receiver = CONTACT_RECEIVER_EMAIL || SENDER_EMAIL || 'abinesh26060@gmail.com';
  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  await transporter.sendMail({
    from: `"Portfolio Contact" <${fromEmail}>`,
    to: receiver,
    replyTo: email,
    subject: `[Portfolio Inquiry] ${subject}`,
    text: `New message from ${fullName} (${email})\n\nSubject: ${subject}\n\n${message}`,
    html: `
      <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #FAFBFF; color: #172033; border-radius: 16px; border: 1px solid #E2E8F0;">
        <h2 style="margin: 0 0 16px; color: #4F46E5;">New Portfolio Contact Message</h2>
        <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
        <div style="padding: 16px; background: #FFFFFF; border-radius: 12px; border: 1px solid #E2E8F0; line-height: 1.6;">
          ${safeMessage}
        </div>
      </div>
    `,
  });

  return true;
};

/**
 * Validates contact form fields and returns sanitized values or an array of errors.
 */
const validateContactPayload = (body) => {
  const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  const errors = [];

  if (!fullName || fullName.length < 2 || fullName.length > 100) {
    errors.push('Full name must be between 2 and 100 characters.');
  }

  if (!email || !validator.isEmail(email) || email.length > 150) {
    errors.push('Please enter a valid email address.');
  }

  if (!subject || subject.length < 3 || subject.length > 160) {
    errors.push('Subject must be between 3 and 160 characters.');
  }

  if (!message || message.length < 10 || message.length > 3000) {
    errors.push('Message must be between 10 and 3000 characters.');
  }

  return {
    errors,
    sanitized: { fullName, email, subject, message },
  };
};

/**
 * @desc    Submit a contact form inquiry
 * @route   POST /api/contact
 * @access  Public (rate-limited)
 */
export const submitContact = async (req, res, next) => {
  try {
    // Honeypot anti-spam check: bots often fill hidden fields like "website"
    if (req.body?.website) {
      return res.status(200).json({
        success: true,
        message: 'Thank you for reaching out. Your message has been received.',
      });
    }

    const { errors, sanitized } = validateContactPayload(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database connection is currently unavailable. Please try again shortly or email abinesh26060@gmail.com directly.',
      });
    }

    const contact = await Contact.create(sanitized);

    let emailNotified = false;
    try {
      emailNotified = await sendNotificationEmail(sanitized);
      if (emailNotified) {
        contact.emailNotified = true;
        await contact.save();
      }
    } catch (emailErr) {
      // Do not fail the user request if DB save succeeded but SMTP failed
      console.error('Nodemailer notification failed:', emailErr.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received. I will get back to you soon.',
      data: {
        id: contact._id,
        createdAt: contact.createdAt,
        emailNotified,
      },
    });
  } catch (err) {
    return next(err);
  }
};

