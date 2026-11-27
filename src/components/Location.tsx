import { useEffect, useRef, useState } from 'react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { clinic, telHref, whatsappHref } from '../config/clinic';
import { useLang } from '../i18n/LanguageContext';
import { WhatsAppIcon } from './icons';

export function Location() {
  const { t, lang } = useLang();
  const l = t.location;
  const a = clinic.address;
  const mapBox = useRef<HTMLDivElement>(null);
  const [showMap, setShowMap] = useState(false);

  // Load the Google map only when it approaches the viewport.
  useEffect(() => {
    const el = mapBox.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShowMap(true);
        io.disconnect();
      }
    }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="location" aria-labelledby="location-title" className="bg-ivory py-24 md:py-36">
      <div className="site-container grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" data-reveal-group>
          <h2 id="location-title" data-reveal className="h2">
            {l.heading}
          </h2>

          <address data-reveal className="mt-10 not-italic">
            <p className="flex items-center gap-2 text-[0.9375rem] font-semibold text-teal">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {l.addressLabel}
            </p>
            <p className="mt-3 font-display text-[1.5rem] font-semibold leading-[1.35] tracking-[-0.015em] text-navy md:text-[1.75rem]">
              {clinic.name[lang]}
              <br />
              {a.floor[lang]}
              <br />
              {a.street[lang]}
              <br />
              {a.city[lang]}{lang === 'ar' ? '، ' : ', '}{a.country[lang]}
            </p>
          </address>

          <dl data-reveal className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="bg-sage p-5">
              <dt className="text-[0.875rem] text-ink/75">{l.plusCodeLabel}</dt>
              <dd className="mt-1 text-[1.0625rem] font-medium text-ink" dir="ltr">
                {a.plusCode}
              </dd>
            </div>
            <div className="bg-sage p-5">
              <dt className="text-[0.875rem] text-ink/75">{l.phoneLabel}</dt>
              <dd className="mt-1 text-[1.0625rem] font-medium text-ink">
                <a href={telHref} className="underline decoration-teal/40 underline-offset-4 hover:decoration-teal" dir="ltr">
                  {clinic.phone.display}
                </a>
              </dd>
            </div>
            <div className="bg-sage p-5 sm:col-span-2">
              <dt className="flex items-center gap-2 text-[0.875rem] text-ink/75">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {l.hoursLabel}
              </dt>
              <dd className="mt-1 text-[1.0625rem] text-ink">
                {clinic.hours.schedule.length > 0 ? (
                  <ul className="space-y-1">
                    {clinic.hours.schedule.map((row) => (
                      <li key={row.days.en} className="flex justify-between gap-6">
                        <span>{row.days[lang]}</span>
                        <span className="font-medium">{row.hours[lang]}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <>
                    <span className="font-medium">{l.opensAt}</span>
                    <span className="mt-1 block text-[0.9375rem] text-ink/75">{l.hoursConfirm}</span>
                  </>
                )}
              </dd>
            </div>
          </dl>

          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <a href={clinic.maps.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-navy">
              <Navigation className="h-4 w-4" aria-hidden="true" />
              {l.directions}
            </a>
            <a href={telHref} className="btn btn-outline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {l.call}
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon className="h-4 w-4" />
              {l.whatsapp}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <div ref={mapBox} className="map-frame relative h-[420px] overflow-hidden bg-sage md:h-[560px] lg:h-full lg:min-h-[640px]">
            {/* Designed fallback, visible until (or if) the Google map loads */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center" aria-hidden="true">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-white">
                <MapPin className="h-6 w-6" />
              </span>
              <span className="font-display text-[1.25rem] font-semibold text-navy">{clinic.name[lang]}</span>
              <span className="text-[0.9375rem] text-ink/75" dir="ltr">{a.plusCode}</span>
            </div>
            {showMap ? (
              <iframe
                title={l.mapTitle}
                src={`${clinic.maps.embedUrl}&hl=${lang}`}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <span className="sr-only">{l.mapTitle}</span>
            )}
            <a
              href={clinic.maps.placeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-light absolute bottom-4 end-4 shadow-[0_10px_30px_-12px_rgba(16,42,67,0.45)]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {l.openMap}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
