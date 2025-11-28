import type { SendOptions, IMessagingProvider } from '../index.js';


export type BrevoOptions = { apiKey: string };


export class BrevoProvider implements IMessagingProvider {
private apiKey: string;
constructor(opts: BrevoOptions) {
if (!opts.apiKey) console.warn('BrevoProvider created without API key — will fail at runtime');
this.apiKey = opts.apiKey;
}


async send(opts: SendOptions): Promise<void> {
if (!this.apiKey) throw new Error('Brevo API key not configured');


const body = {
sender: { name: process.env.BREVO_SENDER_NAME || 'No Reply', email: process.env.BREVO_SENDER_EMAIL || 'no-reply@yourdomain.com' },
to: [{ email: opts.to }],
subject: opts.subject,
htmlContent: opts.html,
textContent: opts.text
} as any;


const res = await fetch('https://api.brevo.com/v3/smtp/email', {
method: 'POST',
headers: {
'Content-Type': 'application/json',
'api-key': this.apiKey
},
body: JSON.stringify(body)
});


if (!res.ok) {
const text = await res.text();
throw new Error(`Brevo send failed: ${res.status} ${text}`);
}
}
}