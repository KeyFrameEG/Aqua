import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { environment } from '../../environments/environment';
import { normalizePhone } from './contact-validators';

export interface ContactRequest {
  name: string;
  phone: string;
  email: string;
  level: string;
  service: string;
  date: string;
  message: string;
  lang: string;
}

/** Shown in the email for optional fields left empty. */
const EMPTY = '—';
/** Business time zone used for `submitted_at`. */
const TIME_ZONE = 'Africa/Cairo';
const MOCK_DELAY_MS = 800;

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly config = environment.emailjs;

  /**
   * Sends the contact request through EmailJS. The recipient is configured in the EmailJS template, never here.
   * Placeholder keys: mock success in development, failure in production (nothing is ever faked there).
   */
  async send(data: ContactRequest): Promise<void> {
    const params = this.toTemplateParams(data);

    if (this.hasPlaceholderKeys()) {
      if (environment.production) {
        console.error('[ContactService] EmailJS keys are missing: replace the YOUR_* placeholders in ' +
          'src/environments/environment.ts. The contact request was NOT sent.');
        throw new Error('EmailJS is not configured');
      }
      console.info('[ContactService] Mock mode (development, placeholder EmailJS keys). Nothing was sent. Params:', params);
      await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
      return;
    }

    await emailjs.send(this.config.serviceId, this.config.templateId, params, { publicKey: this.config.publicKey });
  }

  private hasPlaceholderKeys(): boolean {
    const { serviceId, templateId, publicKey } = this.config;
    return [serviceId, templateId, publicKey].some((v) => !v || v.startsWith('YOUR_'));
  }

  /** Name and phone first; empty optional fields become "—". `reply_to` stays a bare address or empty. */
  private toTemplateParams(d: ContactRequest): Record<string, string> {
    const text = (v: string) => (v ?? '').trim() || EMPTY;
    const email = (d.email ?? '').trim();
    return {
      name: d.name.trim(),
      phone: normalizePhone(d.phone) ?? d.phone.trim(),
      email: email || EMPTY,
      reply_to: email,
      level: text(d.level),
      service: text(d.service),
      travel_date: text(d.date),
      message: text(d.message),
      subject: text(d.service),
      language: d.lang,
      submitted_at: this.timestamp(),
    };
  }

  /** e.g. "15 Dec 2026, 12:30 GMT+2 (Africa/Cairo)". */
  private timestamp(): string {
    const now = new Date();
    try {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: TIME_ZONE, year: 'numeric', month: 'short', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hour12: false, timeZoneName: 'shortOffset',
      }).format(now);
      return `${formatted} (${TIME_ZONE})`;
    } catch {
      return `${now.toISOString()} (UTC)`;
    }
  }
}
