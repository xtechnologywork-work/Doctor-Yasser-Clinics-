import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { prefillSpecialty } from '../lib/events';
import { Picture } from './Picture';

export function Specialties() {
  const { t } = useLang();
  const items = t.specialties.items;
  const [active, setActive] = useState(0);
  const blockRefs = useRef<(HTMLElement | null)[]>([]);

  // The sticky picture follows whichever specialty is in the middle of the screen (desktop).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    blockRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="specialties" aria-labelledby="specialties-title" className="bg-ivory py-24 md:py-36">
      <div className="site-container">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10" data-reveal-group>
          <h2 id="specialties-title" data-reveal className="h2 md:col-span-7">
            {t.specialties.heading}
          </h2>
          <p data-reveal className="text-[1.125rem] leading-relaxed text-ink md:col-span-5 md:pt-3 lg:col-span-4 lg:col-start-9">
            {t.specialties.intro}
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Sticky media column (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="img-frame relative aspect-[4/5]">
                {items.map((item, i) => (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-out ${
                      i === active ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                    }`}
                    aria-hidden={i !== active}
                  >
                    <Picture
                      name={item.image.base}
                      alt={i === active ? item.image.alt : ''}
                      sizes="38vw"
                      imgClassName="h-full w-full object-cover"
                      position={item.image.base === 'consultation' ? '58% 50%' : '50% 50%'}
                    />
                  </div>
                ))}
              </div>
              <ol className="mt-5 flex gap-2" aria-hidden="true">
                {items.map((item, i) => (
                  <li key={item.id} className="h-[3px] flex-1 overflow-hidden bg-ink/10">
                    <span className={`block h-full bg-teal transition-transform duration-700 ease-out ${i <= active ? 'scale-x-100' : 'scale-x-0'} origin-left rtl:origin-right`} />
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-7">
            {items.map((item, i) => (
              <article
                key={item.id}
                ref={(el) => (blockRefs.current[i] = el)}
                data-index={i}
                aria-labelledby={`spec-${item.id}`}
                className={`specialty ${i > 0 ? 'mt-20 md:mt-28 lg:mt-0' : ''} lg:flex lg:min-h-[64vh] lg:flex-col lg:justify-center`}
                data-reveal-group
              >
                <div className="img-frame mb-8 aspect-[4/3] lg:hidden" data-reveal>
                  <Picture
                    name={item.image.base}
                    alt={item.image.alt}
                    sizes="(min-width: 768px) 90vw, 100vw"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
                <h3 id={`spec-${item.id}`} data-reveal className="h3">
                  {item.name}
                </h3>
                <p data-reveal className="mt-6 max-w-[36rem] text-[1.125rem] leading-[1.7] text-ink">
                  {item.description}
                </p>
                <div data-reveal className="mt-8">
                  <h4 className="text-[0.9375rem] font-semibold text-navy">{item.topicsLabel}</h4>
                  <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {item.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-3 text-[1rem] text-ink">
                        <Check className="mt-[0.3em] h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  data-reveal
                  href="#booking"
                  onClick={() => prefillSpecialty(item.id)}
                  className="link-arrow group mt-10 self-start text-navy"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="flip-rtl h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
