import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { clinic, telHref, whatsappHref } from '../config/clinic';
import { useLang } from '../i18n/LanguageContext';
import { WhatsAppIcon } from './icons';

const LINKS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'specialties', key: 'specialties' },
  { id: 'experience', key: 'experience' },
  { id: 'location', key: 'location' },
] as const;

export function Wordmark({ light = false, className = '' }: { light?: boolean; className?: string }) {
  const { lang } = useLang();
  return (
    <span className={`wordmark inline-flex items-baseline gap-[0.35em] whitespace-nowrap font-display ${className}`}>
      {lang === 'ar' ? (
        <>
          <span className="font-semibold">عيادات</span>
          <span className={`font-semibold ${light ? 'text-teal-light' : 'text-teal'}`}>د. ياسر العباس</span>
        </>
      ) : (
        <>
          <span className="font-bold tracking-[-0.02em]">Doctor Yasser</span>
          <span className={`font-medium tracking-[-0.01em] ${light ? 'text-white/70' : 'text-muted'}`}>Clinics</span>
        </>
      )}
    </span>
  );
}

export function LangSwitch({ className = '', onDark = false }: { className?: string; onDark?: boolean }) {
  const { t, toggle, lang } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      lang={lang === 'ar' ? 'en' : 'ar'}
      aria-label={t.nav.switchLabel}
      className={`lang-switch inline-flex h-10 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors ${
        onDark ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-ink/5'
      } ${className}`}
    >
      {t.nav.switchTo}
    </button>
  );
}

export function Nav() {
  const { t, dir, lang } = useLang();
  const hidden = dir === 'rtl' ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)';
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section in view.
  useEffect(() => {
    const ids = [...LINKS.map((l) => l.id), 'trust', 'reviews', 'booking', 'faq'];
    const map: Record<string, string> = { trust: 'home', reviews: 'experience', booking: '', faq: 'location' };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(map[e.target.id] ?? e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    requestAnimationFrame(() => firstLink.current?.focus());
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      menuButton.current?.focus();
    };
  }, [open]);

  const onDark = !solid && !open;

  return (
    <>
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ease-out ${
          solid && !open ? 'bg-ivory/95 text-ink shadow-[0_1px_0_rgba(16,42,67,0.08),0_8px_24px_-16px_rgba(16,42,67,0.25)]' : 'text-white'
        }`}
      >
        <div className={`site-container flex items-center justify-between transition-[height] duration-500 ${solid ? 'h-16' : 'h-20 md:h-24'}`}>
          <a href="#home" className="relative z-10 text-[1.125rem] md:text-[1.25rem]" aria-label={`${t.nav.home} — ${clinic.name.en}`}>
            <Wordmark light={onDark || open} />
          </a>

          <nav aria-label={t.nav.primary} className="hidden xl:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={active === l.id ? 'location' : undefined}
                    className={`nav-link ${active === l.id ? 'is-active' : ''}`}
                  >
                    {t.nav[l.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2">
            <LangSwitch onDark={onDark || open} className="hidden sm:inline-flex" />
            <a href="#booking" className={`btn btn-sm hidden md:inline-flex ${onDark ? 'btn-light' : 'btn-teal'}`}>
              {t.nav.book}
            </a>
            <button
              ref={menuButton}
              type="button"
              className={`grid h-11 w-11 place-items-center rounded-full transition-colors xl:hidden ${onDark || open ? 'hover:bg-white/10' : 'hover:bg-ink/5'}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.primary}
            className="fixed inset-0 z-40 flex flex-col bg-navy text-white xl:hidden"
            initial={{ clipPath: hidden }}
            animate={{ clipPath: 'inset(0 0% 0 0%)' }}
            exit={{ clipPath: hidden }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label={t.nav.primary} className="site-container flex flex-1 flex-col justify-center pt-24">
              <ul className="space-y-1">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      className="block py-2 font-display text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-white/90 hover:text-white sm:text-[2.5rem]"
                    >
                      {t.nav[l.key]}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-10 flex flex-col gap-3 sm:flex-row"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <a href="#booking" onClick={() => setOpen(false)} className="btn btn-light justify-center">
                  {t.nav.book}
                </a>
                <a href={telHref} className="btn btn-ghost-light justify-center">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span dir="ltr">{clinic.phone.display}</span>
                </a>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light justify-center">
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
              </motion.div>
            </nav>
            <div className="site-container flex items-center justify-between pb-8 pt-6 text-white/70">
              <span className="text-[0.875rem]">{clinic.address.city[lang]}{lang === 'ar' ? '، ' : ', '}{clinic.address.country[lang]}</span>
              <LangSwitch onDark />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
