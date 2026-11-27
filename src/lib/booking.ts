import { clinic, whatsappHref } from '../config/clinic';
import type { Content } from '../i18n/content';
import type { Lang } from '../config/clinic';
import type { BookingSpecialty } from './events';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'any';

export interface AppointmentRequest {
  name: string;
  phone: string;
  specialty: BookingSpecialty | '';
  date: string; // yyyy-mm-dd
  time: TimeOfDay | '';
  message: string;
}

export type FieldErrors = Partial<Record<keyof AppointmentRequest, string>>;

export const emptyRequest: AppointmentRequest = { name: '', phone: '', specialty: '', date: '', time: '', message: '' };

/** Today's date in Qatar (UTC+3, no daylight saving) as yyyy-mm-dd. */
export function todayInQatar(): string {
  const now = new Date(Date.now() + 3 * 60 * 60 * 1000);
  return now.toISOString().slice(0, 10);
}

/** Accepts Qatar numbers (8 digits, optional +974 / 00974) and international numbers with a country code. */
export function normalisePhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-().]/g, '').replace(/^00/, '+');
  if (/^\+?974[3-7]\d{7}$/.test(cleaned)) return `+974${cleaned.slice(-8)}`;
  if (/^[3-7]\d{7}$/.test(cleaned)) return `+974${cleaned}`;
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) return cleaned;
  return null;
}

export function validate(req: AppointmentRequest, t: Content['booking']): FieldErrors {
  const errors: FieldErrors = {};
  if (req.name.trim().length < 2) errors.name = t.errors.name;
  if (!normalisePhone(req.phone)) errors.phone = t.errors.phone;
  if (!req.specialty) errors.specialty = t.errors.specialty;
  if (!req.date || req.date < todayInQatar()) errors.date = t.errors.date;
  if (!req.time) errors.time = t.errors.time;
  return errors;
}

export function formatDate(iso: string, lang: Lang): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-QA-u-nu-latn' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** The WhatsApp message, built line by line from what has been filled in so far. */
export function composeMessage(req: AppointmentRequest, t: Content['booking'], lang: Lang): string {
  const m = t.message;
  const lines = [m.greeting, ''];
  if (req.name.trim()) lines.push(`${m.name}: ${req.name.trim()}`);
  if (req.phone.trim()) lines.push(`${m.phone}: ${normalisePhone(req.phone) ?? req.phone.trim()}`);
  if (req.specialty) lines.push(`${m.specialty}: ${t.specialtyOptions[req.specialty]}`);
  if (req.date) lines.push(`${m.date}: ${formatDate(req.date, lang)}`);
  if (req.time) lines.push(`${m.time}: ${t.timeOptions[req.time]}`);
  if (req.message.trim()) lines.push(`${m.note}: ${req.message.trim()}`);
  lines.push('', m.footer);
  return lines.join('\n');
}

export type SubmitResult = { channel: 'whatsapp'; url: string } | { channel: 'endpoint' };

/**
 * Sends the request. With `clinic.booking.endpoint` set, it POSTs JSON to that CRM / booking webhook.
 * Otherwise it returns a WhatsApp link with the formatted message for the visitor to send.
 */
export async function submitAppointment(req: AppointmentRequest, t: Content['booking'], lang: Lang): Promise<SubmitResult> {
  if (clinic.booking.endpoint) {
    const res = await fetch(clinic.booking.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...req,
        phone: normalisePhone(req.phone),
        language: lang,
        source: 'website',
        submittedAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(`Booking endpoint responded ${res.status}`);
    return { channel: 'endpoint' };
  }
  return { channel: 'whatsapp', url: whatsappHref(composeMessage(req, t, lang)) };
}
