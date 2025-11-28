export type SendOptions = {
to: string;
subject: string;
html?: string;
text?: string;
};


export interface IMessagingProvider {
send(opts: SendOptions): Promise<void>;
}

import dotenv from 'dotenv';
dotenv.config();
import { BrevoProvider } from './provider/brevo.js';
// import { SmtpFallback } from './provider/smtpFallback';


const defaultProvider = new BrevoProvider({ apiKey: process.env.BREVO_API_KEY || '' });
// const fallback = new SmtpFallback({ user: process.env.SMTP_USER || '', pass: process.env.SMTP_PASS || '' });


export async function sendEmail(opts: SendOptions) {
try {
await defaultProvider.send(opts);
} catch (err) {
    console.error('Error sending email via Brevo:', err);
// If provider fails, attempt fallback
// console.warn('Primary provider failed — trying SMTP fallback', err);
// await fallback.send(opts);
}
}


export default {
sendEmail
};