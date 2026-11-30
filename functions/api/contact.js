/**
 * Contact form endpoint as a Cloudflare Pages Function.
 * Replaces the old Railway/Express backend: same payload, same email.
 *
 * NOTE: an identical copy lives at /functions/api/contact.js (repo root).
 * Cloudflare picks up whichever sits at the Pages project's root directory;
 * keep both copies in sync.
 *
 * Requires the RESEND_API_KEY environment variable in the Cloudflare Pages
 * project settings (Production + Preview).
 */

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY) {
    return json({ error: 'Email service not configured' }, 500);
  }

  let data;
  try {
    data = await request.json();
  } catch (e) {
    return json({ error: 'Invalid JSON body' }, 400);
  }

  const { name, email, subject, message } = data || {};
  if (!name || !email || !subject || !message) {
    return json({ error: 'All fields are required' }, 400);
  }
  const limits = { name: 100, email: 254, subject: 150, message: 3000 };
  for (const [field, max] of Object.entries(limits)) {
    if (String({ name, email, subject, message }[field]).length > max) {
      return json({ error: `${field} too long` }, 400);
    }
  }

  const esc = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    subject: escapeHtml(subject),
    message: escapeHtml(message).replace(/\n/g, '<br>'),
  };

  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Contact Form <noreply@gilbertworld.com>',
      to: ['gilberty005@gmail.com'],
      reply_to: String(email),
      subject: `Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Contact Form Submission</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${esc.name}</p>
            <p><strong>Email:</strong> ${esc.email}</p>
            <p><strong>Subject:</strong> ${esc.subject}</p>
            <p><strong>Message:</strong></p>
            <div style="background: white; padding: 15px; border-radius: 4px; margin-top: 10px;">
              ${esc.message}
            </div>
          </div>
          <p style="color: #666; font-size: 12px;">
            Sent from your website contact form on ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    }),
  });

  if (!resp.ok) {
    let detail = 'Failed to send email';
    try {
      const err = await resp.json();
      detail = err.message || detail;
    } catch (e) { /* keep default */ }
    return json({ error: `Resend error: ${detail}` }, 502);
  }

  return json({ message: 'Email sent successfully' });
}
