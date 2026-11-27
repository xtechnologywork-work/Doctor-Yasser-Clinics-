import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { OPEN_TOUR_EVENT } from '../lib/events';
import { media } from '../lib/media';

/** Full-screen viewer for the walkthrough film, with sound and native controls (opt-in, loaded on demand). */
export function TourModal() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const onOpen = () => {
      opener.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener(OPEN_TOUR_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_TOUR_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab') {
        // Keep focus inside the dialog (close button + video controls).
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('#tour-dialog button, #tour-dialog video'));
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="tour-dialog"
          role="dialog"
          aria-modal="true"
          aria-label={t.modal.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1C2D]/95 p-4 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="absolute end-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:end-8 md:top-8"
            aria-label={t.modal.close}
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <motion.div
            className="w-full max-w-[1400px]"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <video
              className="aspect-video w-full bg-black"
              src={media('media/clinic-walkthrough-tour.mp4')}
              poster={media('images/poster-landscape-1920.jpg')}
              controls
              autoPlay
              playsInline
              preload="auto"
            >
            </video>
            <p className="mt-4 text-[0.9375rem] text-white/75">{t.hero.videoLabel}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
