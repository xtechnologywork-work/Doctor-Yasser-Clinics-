/**
 * Single source of truth for every business fact shown on the site.
 * Edit this file (not the components) when the clinic confirms new details.
 *
 * Rules: only verified information belongs here. Leave a field empty (or an
 * empty array) when it is not yet confirmed; the UI hides what is not set.
 */

export type Lang = 'en' | 'ar';
export type Bilingual = Record<Lang, string>;

export interface OpeningHoursRow {
  /** e.g. { en: 'Sunday – Thursday', ar: 'الأحد – الخميس' } */
  days: Bilingual;
  /** e.g. { en: '9:00 AM – 5:00 PM', ar: '9:00 ص – 5:00 م' } */
  hours: Bilingual;
}

export const clinic = {
  /** Public URL once the site is deployed, without trailing slash. Used for canonical, Open Graph and sitemap. */
  siteUrl: '',

  name: { en: 'Doctor Yasser Clinics', ar: 'عيادات الدكتور ياسر العباس' } as Bilingual,
  /** Name as it appears on the Google Business listing. */
  registeredArabicName: 'عيادة د. ياسر العباس للمسالك البولية',

  doctor: {
    name: { en: 'Dr. Yasser Al-Abbas', ar: 'د. ياسر العباس' } as Bilingual,
    /**
     * Verified credentials only (degrees, board certifications, memberships, years of practice).
     * Each entry is rendered as a line in the "About the doctor" section. Empty = section hidden.
     * Example: { en: 'Board certified in Urology', ar: 'البورد في جراحة المسالك البولية' }
     */
    credentials: [] as Bilingual[],
    /** Languages spoken in consultation, once confirmed. Example: { en: 'Arabic, English', ar: 'العربية، الإنجليزية' } */
    languages: null as Bilingual | null,
  },

  phone: {
    display: '6000 3147',
    international: '+974 6000 3147',
    e164: '+97460003147',
  },

  whatsapp: {
    display: '+974 6000 3147',
    /** Digits only, country code first, for wa.me links. */
    number: '97460003147',
  },

  /** Optional email; leave empty if the clinic does not publish one. */
  email: '',

  address: {
    floor: { en: 'Floor 8, BDG', ar: 'الطابق 8، مبنى BDG' } as Bilingual,
    street: { en: 'Street 303', ar: 'شارع 303' } as Bilingual,
    city: { en: 'Lusail', ar: 'لوسيل' } as Bilingual,
    country: { en: 'Qatar', ar: 'قطر' } as Bilingual,
    countryCode: 'QA',
    plusCode: '9GR9+9W2, Lusail, Qatar',
    /** Decoded from the plus code 7HQH9GR9+9W2. */
    geo: { lat: 25.390888, lng: 51.519766 },
  },

  maps: {
    /** Opens the clinic in Google Maps. Replace with the exact Google Business share link when available. */
    placeUrl: 'https://www.google.com/maps/search/?api=1&query=9GR9%2B9W2%2C%20Lusail%2C%20Qatar',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=9GR9%2B9W2%2C%20Lusail%2C%20Qatar',
    /** Public Google reviews for the clinic. Replace with the listing's review link when available. */
    reviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9%20%D8%AF.%20%D9%8A%D8%A7%D8%B3%D8%B1%20%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%B3%20%D9%84%D9%84%D9%85%D8%B3%D8%A7%D9%84%D9%83%20%D8%A7%D9%84%D8%A8%D9%88%D9%84%D9%8A%D8%A9%20Lusail',
    /** Keyless Google Maps embed centred on the plus code. */
    embedUrl: 'https://maps.google.com/maps?q=25.390888,51.519766&z=16&output=embed',
  },

  rating: {
    value: 4.9,
    count: 278,
    source: 'Google',
  },

  /**
   * Opening hours. Only "opens at 9:00 AM" is verified so far.
   * Add full rows to `schedule` when the clinic confirms them; while it is empty the site
   * shows the verified opening time and asks visitors to call to confirm.
   */
  hours: {
    opensAt: { en: '9:00 AM', ar: '9:00 صباحًا' } as Bilingual,
    schedule: [] as OpeningHoursRow[],
  },

  specialties: ['urology', 'andrology', 'endocrinology'] as const,

  /** Social profiles, once the clinic shares them. Empty = hidden. */
  social: [] as { label: string; url: string }[],

  /**
   * Appointment requests. With no endpoint the form composes a WhatsApp message.
   * Set `endpoint` to a CRM / booking webhook (POST JSON) to send requests there instead.
   */
  booking: {
    endpoint: '',
  },
} as const;

export const telHref = `tel:${clinic.phone.e164}`;
export const whatsappHref = (text?: string) =>
  `https://wa.me/${clinic.whatsapp.number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export type SpecialtyId = (typeof clinic.specialties)[number];
