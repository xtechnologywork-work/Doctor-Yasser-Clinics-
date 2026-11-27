import { useEffect, useState } from 'react';
import { CalendarCheck, Phone } from 'lucide-react';
import { telHref, whatsappHref } from '../config/clinic';
import { useLang } from '../i18n/LanguageContext';
import { WhatsAppIcon } from './icons';

/** Call | WhatsApp | Book — phones only, after the hero, hidden while the booking form is on screen. */
export function MobileBar() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let pastHero = false;
    let bookingVisible = false;
    let footerVisible = false;
    const update = () => setShow(pastHero && !bookingVisible && !footerVisible);
    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.7;
      update();
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target.id === 'booking') bookingVisible = e.isIntersecting;
        if (e.target.tagName === 'FOOTER') footerVisible = e.isIntersecting;
      });
      update();
    }, { rootMargin: '0px 0px -30% 0px' });
    const booking = document.getElementById('booking');
    const footer = document.querySelector('footer');
    if (booking) io.observe(booking);
    if (footer) io.observe(footer);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label={t.mobileBar.label}
      className={`mobile-bar fixed inset-x-0 bottom-0 z-40 bg-navy/95 text-white transition-transform duration-500 ease-out md:hidden ${
        show ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
      aria-hidden={!show}
    >
      <div className="grid grid-cols-3">
        <a href={telHref} tabIndex={show ? 0 : -1} className="mobile-bar__item">
          <Phone className="h-5 w-5" aria-hidden="true" />
          {t.mobileBar.call}
        </a>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1} className="mobile-bar__item">
          <WhatsAppIcon className="h-5 w-5" />
          {t.mobileBar.whatsapp}
        </a>
        <a href="#booking" tabIndex={show ? 0 : -1} className="mobile-bar__item bg-teal">
          <CalendarCheck className="h-5 w-5" aria-hidden="true" />
          {t.mobileBar.book}
        </a>
      </div>
    </nav>
  );
}
