import { useId, useState } from 'react';
import { Phone, Plus } from 'lucide-react';
import { telHref, whatsappHref } from '../config/clinic';
import { useLang } from '../i18n/LanguageContext';
import { WhatsAppIcon } from './icons';

export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-sage py-24 md:py-36">
      <div className="site-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4" data-reveal-group>
          <h2 id="faq-title" data-reveal className="h2">
            {t.faq.heading}
          </h2>
          <p data-reveal className="mt-6 max-w-[24rem] text-[1.125rem] leading-relaxed text-ink">
            {t.faq.text}
          </p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <a href={telHref} className="btn btn-navy">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t.faq.call}
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon className="h-4 w-4" />
              {t.faq.whatsapp}
            </a>
          </div>
        </div>

        <div className="grid gap-2 lg:col-span-8" data-reveal-group>
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${uid}-q${i}`;
            const panelId = `${uid}-a${i}`;
            return (
              <div key={item.q} data-reveal className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-6 text-start md:px-8"
                  >
                    <span className="font-display text-[1.125rem] font-semibold leading-snug tracking-[-0.01em] text-navy md:text-[1.3125rem]">
                      {item.q}
                    </span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-500 ${isOpen ? 'rotate-45 bg-navy text-white' : 'bg-sage text-navy'}`}>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} className="faq-panel">
                  <div className="overflow-hidden">
                    <p className="max-w-[44rem] px-6 pb-7 text-[1.0625rem] leading-[1.7] text-ink md:px-8">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
