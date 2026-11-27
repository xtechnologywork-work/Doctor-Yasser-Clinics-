import { ArrowRight } from 'lucide-react';
import { clinic } from '../config/clinic';
import { useLang } from '../i18n/LanguageContext';
import { Picture } from './Picture';

export function About() {
  const { t, lang } = useLang();
  const { credentials, languages } = clinic.doctor;
  return (
    <section id="about" aria-labelledby="about-title" className="bg-sage py-24 md:py-36">
      <div className="site-container grid items-center gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
        <figure className="md:col-span-5 lg:col-span-5" data-reveal>
          <div className="img-frame aspect-[4/5]">
            <Picture
              name="doctor"
              alt={t.about.portraitAlt}
              sizes="(min-width: 1024px) 38vw, (min-width: 768px) 42vw, 100vw"
              imgClassName="h-full w-full object-cover"
              position="50% 30%"
            />
          </div>
          <figcaption className="mt-4 text-[0.875rem] text-ink/70">{t.about.caption}</figcaption>
        </figure>

        <div className="md:col-span-7 lg:col-span-6 lg:col-start-7" data-reveal-group>
          <h2 id="about-title" data-reveal className="h2">
            {t.about.heading}
          </h2>
          <p data-reveal className="mt-8 text-[1.125rem] leading-[1.7] text-ink md:text-[1.25rem]">
            {t.about.body}
          </p>

          <div data-reveal className="mt-10 bg-ivory/70 p-6 md:p-8">
            <p className="font-display text-[1.5rem] font-semibold tracking-[-0.015em] text-navy md:text-[1.75rem]">
              {clinic.doctor.name[lang]}
            </p>
            <p className="mt-2 text-[1rem] leading-relaxed text-ink/85">{t.about.intro}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.about.focusLabel}>
              {t.about.focus.map((f) => (
                <li key={f} className="rounded-full bg-sage px-4 py-2 text-[0.875rem] font-medium text-deep">
                  {f}
                </li>
              ))}
            </ul>
            {credentials.length > 0 && (
              <div className="mt-6">
                <h3 className="text-[0.9375rem] font-semibold text-navy">{t.about.credentialsLabel}</h3>
                <ul className="mt-2 space-y-1 text-[0.9375rem] text-ink/85">
                  {credentials.map((c) => (
                    <li key={c.en}>{c[lang]}</li>
                  ))}
                </ul>
              </div>
            )}
            {languages && (
              <p className="mt-4 text-[0.9375rem] text-ink/85">
                <span className="font-semibold text-navy">{t.about.languagesLabel}: </span>
                {languages[lang]}
              </p>
            )}
          </div>

          <a data-reveal href="#booking" className="btn btn-navy mt-10">
            {t.about.cta}
            <ArrowRight className="flip-rtl h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
