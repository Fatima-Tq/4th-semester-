/**
 * MedCore HMS — Email Service Layer
 *
 * Modular email service supporting multiple providers:
 *   - stub:     Logs emails to console (development)
 *   - smtp:     Generic SMTP via nodemailer
 *   - sendgrid: SendGrid API
 *   - mailgun:  Mailgun API
 *
 * Provider is selected via EMAIL_PROVIDER env variable.
 * To add a new provider, implement the send() method and register it below.
 */

const config = require('../config');

// ─── Provider Implementations ───────────────────────────────────

const providers = {
  /**
   * Stub provider — logs to console, returns success.
   * Perfect for development and testing.
   */
  stub: {
    name: 'Stub',
    async send({ to, subject, html, text }) {
      console.log('═══════════════════════════════════════════');
      console.log('📧 EMAIL STUB — Message not actually sent');
      console.log('───────────────────────────────────────────');
      console.log(`  To:      ${to}`);
      console.log(`  Subject: ${subject}`);
      console.log(`  Body:    ${text || '(HTML content)'}`);
      console.log('═══════════════════════════════════════════');
      return { success: true, messageId: `stub-${Date.now()}`, provider: 'stub' };
    },
  },

  /**
   * SMTP provider — uses nodemailer.
   * Requires: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
   */
  smtp: {
    name: 'SMTP',
    async send({ to, subject, html, text }) {
      // Lazy-load nodemailer only when SMTP is actually used
      try {
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransport({
          host: config.email.smtp.host,
          port: config.email.smtp.port,
          secure: config.email.smtp.port === 465,
          auth: {
            user: config.email.smtp.user,
            pass: config.email.smtp.pass,
          },
        });
        const info = await transporter.sendMail({
          from: config.email.from,
          to,
          subject,
          html,
          text,
        });
        return { success: true, messageId: info.messageId, provider: 'smtp' };
      } catch (error) {
        console.error('SMTP send error:', error.message);
        return { success: false, error: error.message, provider: 'smtp' };
      }
    },
  },

  /**
   * SendGrid provider — uses @sendgrid/mail.
   * Requires: SENDGRID_API_KEY
   */
  sendgrid: {
    name: 'SendGrid',
    async send({ to, subject, html, text }) {
      try {
        const sgMail = require('@sendgrid/mail');
        sgMail.setApiKey(config.email.sendgrid.apiKey);
        const [response] = await sgMail.send({
          to,
          from: config.email.from,
          subject,
          html,
          text,
        });
        return { success: true, messageId: response.headers['x-message-id'], provider: 'sendgrid' };
      } catch (error) {
        console.error('SendGrid send error:', error.message);
        return { success: false, error: error.message, provider: 'sendgrid' };
      }
    },
  },

  /**
   * Mailgun provider — uses mailgun.js.
   * Requires: MAILGUN_API_KEY, MAILGUN_DOMAIN
   */
  mailgun: {
    name: 'Mailgun',
    async send({ to, subject, html, text }) {
      try {
        const formData = require('form-data');
        const Mailgun = require('mailgun.js');
        const mg = new Mailgun(formData);
        const client = mg.client({ username: 'api', key: config.email.mailgun.apiKey });
        const result = await client.messages.create(config.email.mailgun.domain, {
          from: config.email.from,
          to: [to],
          subject,
          html,
          text,
        });
        return { success: true, messageId: result.id, provider: 'mailgun' };
      } catch (error) {
        console.error('Mailgun send error:', error.message);
        return { success: false, error: error.message, provider: 'mailgun' };
      }
    },
  },
};

// ─── Email Service ──────────────────────────────────────────────

class EmailService {
  constructor() {
    const providerName = config.email.provider || 'stub';
    this.provider = providers[providerName];
    if (!this.provider) {
      console.warn(`⚠️  Unknown email provider "${providerName}", falling back to stub.`);
      this.provider = providers.stub;
    }
    console.log(`📧 Email service initialized with provider: ${this.provider.name}`);
  }

  /**
   * Send an email.
   * @param {Object} options
   * @param {string} options.to - Recipient email
   * @param {string} options.subject - Subject line
   * @param {string} [options.html] - HTML body
   * @param {string} [options.text] - Plain text body
   */
  async send(options) {
    return this.provider.send(options);
  }

  /**
   * Send a password reset email.
   */
  async sendPasswordReset(to, resetToken, userName) {
    const resetUrl = `${config.frontendUrl}/reset-password?token=${resetToken}`;
    return this.send({
      to,
      subject: 'MedCore HMS — Password Reset Request',
      html: `
        <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #7c3aed; margin: 0;">Med<span style="color: #a855f7;">Core</span></h1>
            <p style="color: #6b7280; margin: 5px 0;">Hospital Management System</p>
          </div>
          <h2 style="color: #1f2937;">Password Reset</h2>
          <p style="color: #4b5563;">Hello ${userName},</p>
          <p style="color: #4b5563;">We received a request to reset your password. Click the button below:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" style="background: linear-gradient(135deg, #7c3aed, #a855f7); color: white; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: 600;">Reset Password</a>
          </div>
          <p style="color: #9ca3af; font-size: 14px;">This link expires in 1 hour. If you didn't request this, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <p style="color: #9ca3af; font-size: 12px; text-align: center;">© 2026 MedCore Health Systems. All rights reserved.</p>
        </div>
      `,
      text: `Hello ${userName}, Reset your password at: ${resetUrl} (expires in 1 hour).`,
    });
  }

  /**
   * Send a welcome email to new users.
   */
  async sendWelcome(to, userName, role) {
    return this.send({
      to,
      subject: 'Welcome to MedCore HMS',
      html: `
        <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #7c3aed; margin: 0;">Med<span style="color: #a855f7;">Core</span></h1>
          </div>
          <h2 style="color: #1f2937;">Welcome, ${userName}!</h2>
          <p style="color: #4b5563;">Your account has been created with the role: <strong>${role}</strong>.</p>
          <p style="color: #4b5563;">You can now sign in at <a href="${config.frontendUrl}" style="color: #7c3aed;">${config.frontendUrl}</a></p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <p style="color: #9ca3af; font-size: 12px; text-align: center;">© 2026 MedCore Health Systems.</p>
        </div>
      `,
      text: `Welcome ${userName}! Your MedCore account is ready. Role: ${role}. Login at ${config.frontendUrl}`,
    });
  }

  /**
   * Send appointment confirmation.
   */
  async sendAppointmentConfirmation(to, details) {
    return this.send({
      to,
      subject: `MedCore — Appointment Confirmed for ${details.date}`,
      html: `
        <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #7c3aed;">Med<span style="color: #a855f7;">Core</span></h1>
          <h2 style="color: #1f2937;">Appointment Confirmed</h2>
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr><td style="padding: 8px; color: #6b7280;">Doctor</td><td style="padding: 8px; color: #1f2937; font-weight: 600;">${details.doctorName}</td></tr>
            <tr><td style="padding: 8px; color: #6b7280;">Date</td><td style="padding: 8px; color: #1f2937;">${details.date}</td></tr>
            <tr><td style="padding: 8px; color: #6b7280;">Time</td><td style="padding: 8px; color: #1f2937;">${details.time}</td></tr>
            <tr><td style="padding: 8px; color: #6b7280;">Department</td><td style="padding: 8px; color: #1f2937;">${details.department || 'General'}</td></tr>
          </table>
          <p style="color: #9ca3af; font-size: 12px; text-align: center;">© 2026 MedCore Health Systems.</p>
        </div>
      `,
      text: `Appointment confirmed with ${details.doctorName} on ${details.date} at ${details.time}.`,
    });
  }
}

// Export singleton instance
module.exports = new EmailService();
