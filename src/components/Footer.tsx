import { ArrowUp, Navigation, Phone } from 'lucide-react';
import { clinic, telHref, whatsappHref } from '../config/clinic';
import { useLang } from '../i18n/LanguageContext';
import { WhatsAppIcon } from './icons';
import { LangSwitch } from './Nav';

export function Footer() {
  const { t, lang } = useLang();
  const a = clinic.address;
  const year = new Date().getFullYear();
  const links = [
    ['home', t.nav.home],
    ['about', t.nav.about],
    ['specialties', t.nav.specialties],
    ['experience', t.nav.experience],
    ['location', t.nav.location],
    ['booking', t.nav.book],
  ] as const;

  return (
    <footer className="bg-[#0C2236] pb-28 pt-24 text-white md:pb-12 md:pt-32">
      <div className="site-container">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-4">
            <p className="max-w-[26rem] text-[1.0625rem] leading-[1.7] text-white/85">{t.footer.description}</p>
            {lang === 'en' && (
              <p lang="ar" dir="rtl" className="mt-5 text-left font-arabic text-[1.0625rem] text-white/70">
                {clinic.registeredArabicName}
              </p>
            )}
          </div>

          <nav aria-label={t.footer.navHeading} className="md:col-span-4 lg:col-span-2">
            <h2 className="footer-heading">{t.footer.navHeading}</h2>
            <ul className="mt-5 space-y-3">
              {links.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="footer-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4 lg:col-span-3">
            <h2 className="footer-heading">{t.footer.specialtiesHeading}</h2>
            <ul className="mt-5 space-y-3">
              {t.specialties.items.map((s) => (
                <li key={s.id}>
                  <a href="#specialties" className="footer-link">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-3">
            <h2 className="footer-heading">{t.footer.contactHeading}</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={telHref} className="footer-link inline-flex items-center gap-2">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span dir="ltr">{clinic.phone.international}</span>
                </a>
              </li>
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="footer-link inline-flex items-center gap-2">
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li className="text-[0.9375rem] leading-relaxed text-white/75">
                {a.floor[lang]}{lang === 'ar' ? '، ' : ', '}{a.street[lang]}
                <br />
                {a.city[lang]}{lang === 'ar' ? '، ' : ', '}{a.country[lang]}
              </li>
              <li>
                <a href={clinic.maps.directionsUrl} target="_blank" rel="noopener noreferrer" className="footer-link inline-flex items-center gap-2">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  {t.footer.directions}
                </a>
              </li>
            </ul>
            <div className="mt-8 flex items-center gap-3">
              <span className="text-[0.875rem] text-white/65">{t.footer.languageHeading}</span>
              <LangSwitch onDark className="bg-white/10" />
            </div>
          </div>
        </div>

        {/* The name returns at full width as the close of the page. */}
        <a href="#home" className="footer-name mt-20 block md:mt-28" aria-label={t.footer.backToTop}>
          {clinic.name[lang]}
        </a>

        <div className="mt-10 flex flex-col gap-4 text-[0.8125rem] leading-relaxed text-white/65 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {clinic.name[lang]}. {t.footer.rights}
            </p>
            <p>{t.footer.disclaimer}</p>
            <p>{t.footer.imagery}</p>
          </div>
          <a href="#home" className="footer-link inline-flex items-center gap-2 self-start md:self-auto">
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
