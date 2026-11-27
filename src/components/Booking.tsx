import { useEffect, useId, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Phone } from 'lucide-react';
import { clinic, telHref, whatsappHref } from '../config/clinic';
import { useLang } from '../i18n/LanguageContext';
import {
  composeMessage,
  emptyRequest,
  submitAppointment,
  todayInQatar,
  validate,
  type AppointmentRequest,
  type FieldErrors,
} from '../lib/booking';
import { PREFILL_EVENT, type BookingSpecialty } from '../lib/events';
import { WhatsAppIcon } from './icons';

type Status = 'idle' | 'sending' | 'done' | 'error';

export function Booking() {
  const { t, lang } = useLang();
  const b = t.booking;
  const uid = useId();
  const [req, setReq] = useState<AppointmentRequest>(emptyRequest);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof AppointmentRequest, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [attempted, setAttempted] = useState(false);
  const [waUrl, setWaUrl] = useState('');
  const [minDate, setMinDate] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMinDate(todayInQatar()), []);

  // A specialty link elsewhere on the page preselects the field.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const specialty = (e as CustomEvent<{ specialty: BookingSpecialty }>).detail.specialty;
      setReq((r) => ({ ...r, specialty }));
      setStatus((s) => (s === 'done' ? 'idle' : s));
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  // Re-validate in the current language when it changes or a touched field changes.
  useEffect(() => {
    const all = validate(req, b);
    const visible: FieldErrors = {};
    (Object.keys(all) as (keyof AppointmentRequest)[]).forEach((k) => {
      if (touched[k]) visible[k] = all[k];
    });
    setErrors(visible);
  }, [req, touched, b]);

  const preview = useMemo(() => {
    const filled = req.name || req.phone || req.specialty || req.date || req.time || req.message;
    return filled ? composeMessage(req, b, lang) : '';
  }, [req, b, lang]);

  const update = (field: keyof AppointmentRequest) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setReq((r) => ({ ...r, [field]: e.target.value }));
  const blur = (field: keyof AppointmentRequest) => () => setTouched((tch) => ({ ...tch, [field]: true }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const all = validate(req, b);
    setAttempted(true);
    setTouched({ name: true, phone: true, specialty: true, date: true, time: true });
    if (Object.keys(all).length) {
      setErrors(all);
      requestAnimationFrame(() => {
        summaryRef.current?.focus();
        const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        first?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
      return;
    }
    if (!clinic.booking.endpoint) {
      // Open WhatsApp synchronously, inside the click, so pop-up blockers allow it.
      const url = whatsappHref(composeMessage(req, b, lang));
      setWaUrl(url);
      window.open(url, '_blank', 'noopener,noreferrer');
      setStatus('done');
      requestAnimationFrame(() => successRef.current?.focus());
      return;
    }
    setStatus('sending');
    try {
      await submitAppointment(req, b, lang);
      setStatus('done');
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus('error');
    }
  };

  const reset = () => {
    setReq(emptyRequest);
    setTouched({});
    setErrors({});
    setAttempted(false);
    setStatus('idle');
  };

  const id = (f: string) => `${uid}-${f}`;
  const fieldProps = (f: keyof AppointmentRequest) => ({
    id: id(f),
    name: f,
    value: req[f],
    onChange: update(f),
    onBlur: blur(f),
    'aria-invalid': errors[f] ? (true as const) : undefined,
    'aria-describedby': [errors[f] ? id(`${f}-err`) : '', f === 'phone' || f === 'message' ? id(`${f}-hint`) : ''].filter(Boolean).join(' ') || undefined,
  });
  const ErrorText = ({ f }: { f: keyof AppointmentRequest }) =>
    errors[f] ? (
      <p id={id(`${f}-err`)} className="field-error">
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        {errors[f]}
      </p>
    ) : null;

  return (
    <section id="booking" aria-labelledby="booking-title" className="bg-navy py-24 text-white md:py-36">
      <div className="site-container grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" data-reveal-group>
          <h2 id="booking-title" data-reveal className="h2 text-white">
            {b.heading}
          </h2>
          <p data-reveal className="mt-8 max-w-[30rem] text-[1.125rem] leading-[1.7] text-white/90 md:text-[1.25rem]">
            {b.text}
          </p>

          <div className="mt-12 grid gap-3" data-reveal>
            <a href={telHref} className="contact-row group">
              <span className="contact-row__icon">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 text-start">
                <span className="block text-[0.9375rem] text-white/75">{b.call}</span>
                <span className="block whitespace-nowrap font-display text-[1.5rem] font-semibold tracking-[-0.01em] sm:text-[1.75rem]" dir="ltr">
                  {clinic.phone.display}
                </span>
              </span>
              <ArrowRight className="flip-rtl h-5 w-5 text-white/60 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="contact-row group">
              <span className="contact-row__icon bg-[#25D366]/15 text-[#5BE38D]">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1 text-start">
                <span className="block text-[0.9375rem] text-white/75">{b.whatsapp}</span>
                <span className="block whitespace-nowrap font-display text-[1.5rem] font-semibold tracking-[-0.01em] sm:text-[1.75rem]" dir="ltr">
                  {clinic.whatsapp.display}
                </span>
              </span>
              <ArrowRight className="flip-rtl h-5 w-5 text-white/60 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <p data-reveal className="mt-6 text-[0.9375rem] text-white/70">
            {b.hoursNote}
          </p>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <div className="bg-ivory p-6 text-ink sm:p-8 md:p-12">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'done' ? (
                <motion.div
                  key="done"
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="py-6 outline-none md:py-10"
                >
                  <CheckCircle2 className="h-10 w-10 text-teal" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-6 font-display text-[1.75rem] font-semibold tracking-[-0.015em] text-navy md:text-[2.25rem]">
                    {clinic.booking.endpoint ? b.formHeading : b.success.heading}
                  </h3>
                  <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink">
                    {clinic.booking.endpoint ? b.success.textEndpoint : b.success.text}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {!clinic.booking.endpoint && (
                      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-teal">
                        <WhatsAppIcon className="h-4 w-4" />
                        {b.success.reopen}
                      </a>
                    )}
                    <a href={telHref} className="btn btn-outline">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      {b.success.callInstead}
                    </a>
                    <button type="button" onClick={reset} className="btn btn-quiet">
                      {b.success.again}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  aria-labelledby={id('form-title')}
                >
                  <h3 id={id('form-title')} className="font-display text-[1.5rem] font-semibold tracking-[-0.015em] text-navy md:text-[1.75rem]">
                    {b.formHeading}
                  </h3>

                  <p ref={summaryRef} tabIndex={-1} className={`outline-none ${attempted && Object.keys(errors).length ? 'field-error mt-4' : 'sr-only'}`} role="alert">
                    {attempted && Object.keys(errors).length ? b.errors.summary : ''}
                  </p>

                  <div className="mt-8 grid gap-x-5 gap-y-6 md:grid-cols-2">
                    <div className="field md:col-span-1">
                      <label htmlFor={id('name')}>{b.fields.name}</label>
                      <input type="text" autoComplete="name" required {...fieldProps('name')} />
                      <ErrorText f="name" />
                    </div>
                    <div className="field">
                      <label htmlFor={id('phone')}>{b.fields.phone}</label>
                      <input type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required placeholder="5555 1234" {...fieldProps('phone')} />
                      <p id={id('phone-hint')} className="field-hint">
                        {b.fields.phoneHint}
                      </p>
                      <ErrorText f="phone" />
                    </div>
                    <div className="field">
                      <label htmlFor={id('specialty')}>{b.fields.specialty}</label>
                      <select required {...fieldProps('specialty')}>
                        <option value="" disabled>
                          {b.fields.specialtyPlaceholder}
                        </option>
                        {(Object.keys(b.specialtyOptions) as (keyof typeof b.specialtyOptions)[]).map((k) => (
                          <option key={k} value={k}>
                            {b.specialtyOptions[k]}
                          </option>
                        ))}
                      </select>
                      <ErrorText f="specialty" />
                    </div>
                    <div className="field">
                      <label htmlFor={id('date')}>{b.fields.date}</label>
                      <input type="date" required min={minDate || undefined} {...fieldProps('date')} />
                      <ErrorText f="date" />
                    </div>
                    <div className="field md:col-span-2">
                      <span id={id('time-label')} className="label">
                        {b.fields.time}
                      </span>
                      <div
                        role="radiogroup"
                        aria-labelledby={id('time-label')}
                        aria-describedby={errors.time ? id('time-err') : undefined}
                        className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
                      >
                        {(Object.keys(b.timeOptions) as (keyof typeof b.timeOptions)[]).map((k) => (
                          <label key={k} className={`choice ${req.time === k ? 'is-checked' : ''}`}>
                            <input
                              type="radio"
                              name="time"
                              value={k}
                              checked={req.time === k}
                              onChange={() => {
                                setReq((r) => ({ ...r, time: k }));
                                setTouched((tch) => ({ ...tch, time: true }));
                              }}
                              className="sr-only"
                            />
                            {b.timeOptions[k]}
                          </label>
                        ))}
                      </div>
                      <ErrorText f="time" />
                    </div>
                    <div className="field md:col-span-2">
                      <label htmlFor={id('message')}>{b.fields.message}</label>
                      <textarea rows={3} maxLength={500} {...fieldProps('message')} />
                      <p id={id('message-hint')} className="field-hint">
                        {b.fields.messageHint}
                      </p>
                    </div>
                  </div>

                  {/* Live preview of the exact message the clinic will receive */}
                  <div className="mt-8 bg-sage p-5 md:p-6" aria-live="off">
                    <p className="flex items-center gap-2 text-[0.875rem] font-semibold text-deep">
                      <WhatsAppIcon className="h-4 w-4 text-[#1DA851]" />
                      {b.previewLabel}
                    </p>
                    <p className={`mt-3 whitespace-pre-line text-[0.9375rem] leading-relaxed ${preview ? 'text-ink' : 'text-ink/60'}`}>
                      {preview || b.previewEmpty}
                    </p>
                  </div>

                  {status === 'error' && (
                    <p className="field-error mt-6" role="alert">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {b.errors.network}
                    </p>
                  )}

                  <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center">
                    <button type="submit" className="btn btn-teal justify-center md:min-w-[15rem]" disabled={status === 'sending'}>
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          {b.sending}
                        </>
                      ) : (
                        <>
                          {!clinic.booking.endpoint && <WhatsAppIcon className="h-4 w-4" />}
                          {b.submit}
                        </>
                      )}
                    </button>
                    <p className="text-[0.875rem] leading-relaxed text-ink/75">
                      {clinic.booking.endpoint ? b.disclaimerEndpoint : b.disclaimer} {b.privacy}
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
