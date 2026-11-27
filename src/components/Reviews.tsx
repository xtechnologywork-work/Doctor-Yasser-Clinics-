import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { clinic } from '../config/clinic';
import { useLang } from '../i18n/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { Stars } from './icons';

export function Reviews() {
  const { t, dir } = useLang();
  const themes = t.reviews.themes;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const regionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = regionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle auto-advance while in view; stops on hover, focus or reduced motion.
  useEffect(() => {
    if (paused || reduced || !visible) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % themes.length), 7000);
    return () => window.clearInterval(id);
  }, [paused, reduced, visible, themes.length]);

  const go = (delta: number) => setIndex((i) => (i + delta + themes.length) % themes.length);
  const Prev = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const Next = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-ivory py-24 md:py-36">
      <div className="site-container">
        <h2 id="reviews-title" data-reveal className="h2 max-w-[40rem]">
          {t.reviews.heading}
        </h2>

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4" data-reveal-group>
            <p data-reveal className="flex items-end gap-3">
              <span className="figure-xl">{clinic.rating.value}</span>
              <span className="mb-[0.6em] text-[1.125rem] text-ink/75">{t.reviews.outOf}</span>
            </p>
            <Stars className="mt-3 text-[1.375rem] text-[#E0A93B]" />
            <p data-reveal className="mt-4 text-[1.0625rem] text-ink">
              {t.reviews.basedOn}
            </p>
            <a
              data-reveal
              href={clinic.maps.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow group mt-8 text-navy"
            >
              <span>{t.reviews.link}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div
            ref={regionRef}
            className="bg-sage p-8 md:p-12 lg:col-span-8 lg:p-16"
            role="region"
            aria-roledescription="carousel"
            aria-label={t.reviews.heading}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            data-reveal
          >
            <div className="relative min-h-[15rem] md:min-h-[16rem]" aria-live={paused ? 'polite' : 'off'}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={`${index}-${t.reviews.themes[0].label}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  aria-roledescription="slide"
                  aria-label={t.reviews.position(index + 1, themes.length)}
                >
                  <figcaption className="text-[0.9375rem] font-semibold text-teal">{themes[index].label}</figcaption>
                  <p className="mt-5 font-display text-[1.625rem] font-medium leading-[1.3] tracking-[-0.015em] text-navy md:text-[2.25rem]">
                    {themes[index].text}
                  </p>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                {themes.map((th, i) => (
                  <button
                    key={th.label}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={t.reviews.goTo(i + 1)}
                    aria-current={i === index}
                    className="group grid h-10 w-10 place-items-center"
                  >
                    <span className={`block h-2 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-navy' : 'w-2 bg-navy/25 group-hover:bg-navy/50'}`} />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label={t.reviews.prev} className="icon-btn">
                  <Prev className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label={t.reviews.next} className="icon-btn">
                  <Next className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <p className="mt-8 text-[0.875rem] leading-relaxed text-ink/75">{t.reviews.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
