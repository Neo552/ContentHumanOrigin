import sgMail from '@sendgrid/mail';

// Initialize SendGrid
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  try {
    if (!process.env.SENDGRID_API_KEY) {
      console.warn('⚠️  SendGrid API key not configured. Email not sent.');
      console.log(`Would send email to: ${to}`);
      console.log(`Subject: ${subject}`);
      return { success: false, error: 'SendGrid not configured' };
    }

    const msg = {
      to,
      from: process.env.SENDGRID_FROM_EMAIL || 'noreply@humanorigincontent.org',
      subject,
      html,
    };

    await sgMail.send(msg);
    console.log(`✅ Email sent to ${to}`);

    return { success: true };
  } catch (error) {
    console.error('❌ Error sending email:', error);
    return { success: false, error: 'Failed to send email' };
  }
}

export function generateVerificationEmail(email: string, token: string, locale: string = 'en') {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const verificationUrl = `${baseUrl}/${locale}/verify-email?token=${token}`;

  const translations = {
    en: {
      subject: 'Verify your HOC account',
      title: 'Welcome to Human Origin Content!',
      body: 'Thank you for joining HOC. Please verify your email address to complete your registration.',
      buttonText: 'Verify Email',
      footer: 'If you did not create this account, please ignore this email.',
      expiry: 'This link will expire in 24 hours.',
    },
    de: {
      subject: 'Verifiziere deinen HOC Account',
      title: 'Willkommen bei Human Origin Content!',
      body: 'Vielen Dank, dass du HOC beitrittst. Bitte verifiziere deine Email-Adresse, um die Registrierung abzuschließen.',
      buttonText: 'Email Verifizieren',
      footer: 'Falls du diesen Account nicht erstellt hast, ignoriere diese Email.',
      expiry: 'Dieser Link läuft in 24 Stunden ab.',
    },
  };

  const t = translations[locale as 'en' | 'de'] || translations.en;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t.subject}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px; text-align: center;">
              <h1 style="margin: 0; color: #0284c7; font-size: 28px; font-weight: 700;">HOC</h1>
              <p style="margin: 5px 0 0; color: #6b7280; font-size: 14px;">Human Origin Content</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 20px 40px;">
              <h2 style="margin: 0 0 20px; color: #111827; font-size: 24px; font-weight: 600;">${t.title}</h2>
              <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">${t.body}</p>

              <!-- Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${verificationUrl}" style="display: inline-block; padding: 14px 32px; background-color: #0284c7; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 16px;">${t.buttonText}</a>
                  </td>
                </tr>
              </table>

              <p style="margin: 20px 0 0; color: #6b7280; font-size: 14px;">
                ${t.expiry}
              </p>

              <p style="margin: 20px 0 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                ${t.footer}
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                © ${new Date().getFullYear()} Human Origin Content. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  return {
    subject: t.subject,
    html,
  };
}
