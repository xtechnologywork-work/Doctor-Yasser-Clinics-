import { clinic } from '../config/clinic';
import { useLang } from '../i18n/LanguageContext';
import { Stars } from './icons';

export function Trust() {
  const { t } = useLang();
  return (
    <section id="trust" aria-labelledby="trust-title" className="bg-ivory py-24 md:py-36">
      <div className="site-container">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10" data-reveal-group>
          <h2 id="trust-title" data-reveal className="h2 md:col-span-6 lg:col-span-5">
            {t.trust.heading}
          </h2>
          <p data-reveal className="statement md:col-span-6 lg:col-span-6 lg:col-start-7 lg:pt-3">
            {t.trust.statement}
          </p>
        </div>

        <div className="mt-16 grid gap-3 md:mt-24 md:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          <a href="#reviews" data-reveal className="trust-cell group">
            <span className="figure">
              {clinic.rating.value}
              <span className="figure-unit">/5</span>
            </span>
            <span className="mt-4 flex items-center gap-3">
              <Stars className="text-[1.05rem] text-[#E0A93B]" />
              <span className="text-[0.9375rem] text-ink">{t.trust.ratingCaption}</span>
            </span>
          </a>
          <a href="#reviews" data-reveal className="trust-cell group">
            <span className="figure">{clinic.rating.count}</span>
            <span className="mt-4 text-[0.9375rem] text-ink">{t.trust.reviewsCaption}</span>
          </a>
          {t.trust.items.map((item) => (
            <div key={item.title} data-reveal className="trust-cell">
              <h3 className="font-display text-[1.375rem] font-semibold leading-snug tracking-[-0.015em] text-navy md:text-[1.5rem]">
                {item.title}
              </h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-ink/80">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
