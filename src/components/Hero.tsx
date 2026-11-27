import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PREVIEW, media } from '../lib/media';
import { Stars } from './icons';

/** Chapter boundaries of the walkthrough film, in seconds (measured from the footage's cuts). */
const CHAPTERS = [0, 2.5, 5];
const DURATION = 7.917;

type PlayState = 'loading' | 'playing' | 'paused' | 'blocked' | 'lite';

interface Connection {
  saveData?: boolean;
  effectiveType?: string;
}

function chooseSources(): { src: string; type: string }[] {
  const portrait = window.matchMedia('(max-aspect-ratio: 3/4)').matches;
  const name = portrait ? 'clinic-walkthrough-portrait' : 'clinic-walkthrough-1080p';
  return [
    { src: media(`media/${name}.av1.mp4`), type: 'video/mp4; codecs="av01.0.08M.08"' },
    { src: media(`media/${name}.mp4`), type: 'video/mp4; codecs="avc1.640028"' },
  ];
}

export function Hero() {
  const { t, lang } = useLang();
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [state, setState] = useState<PlayState>('loading');
  const [ready, setReady] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [veil, setVeil] = useState(false);
  const userPaused = useRef(false);
  const autoPaused = useRef(false);
  const chapterRef = useRef(0);

  const loadAndPlay = useCallback((autoplay: boolean) => {
    const v = videoRef.current;
    if (!v) return;
    if (!v.dataset.loaded && PREVIEW && v.getAttribute('src')) {
      v.dataset.loaded = '1';
    }
    if (!v.dataset.loaded) {
      const usable = chooseSources().find((s) => v.canPlayType(s.type) !== '') ?? chooseSources()[1];
      v.src = usable.src;
      v.dataset.loaded = '1';
    }
    v.play()
      .then(() => setState('playing'))
      .catch(() => setState(autoplay ? 'blocked' : 'paused'));
  }, []);

  // Decide how the film starts: autoplay, wait for a tap (reduced motion / data saver), or fall back to the poster.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: Connection }).connection;
    const lite = !!conn && (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType ?? ''));
    if (reduced || lite) {
      setState('lite');
      return;
    }
    loadAndPlay(true);
  }, [loadAndPlay]);

  // Swap to the matching crop when a phone rotates.
  useEffect(() => {
    const mq = window.matchMedia('(max-aspect-ratio: 3/4)');
    const onChange = () => {
      const v = videoRef.current;
      if (!v || !v.dataset.loaded) return;
      const time = v.currentTime;
      const wasPlaying = !v.paused;
      delete v.dataset.loaded;
      loadAndPlay(false);
      v.currentTime = time;
      if (!wasPlaying) v.pause();
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [loadAndPlay]);

  // Pause when the hero is off screen; resume when it returns (unless the visitor paused it).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      const v = videoRef.current;
      if (!v || !v.dataset.loaded) return;
      // Only resume what this observer paused itself; never restart a film the visitor or the browser stopped.
      if (entry.isIntersecting && autoPaused.current && !userPaused.current) {
        autoPaused.current = false;
        v.play().catch(() => undefined);
      }
      if (!entry.isIntersecting && !v.paused) {
        autoPaused.current = true;
        v.pause();
      }
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Chapter progress and the soft veil that hides the loop seam.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const v = videoRef.current;
      if (v && v.readyState > 0) {
        const time = v.currentTime;
        const dur = v.duration || DURATION;
        let idx = 0;
        for (let i = 0; i < CHAPTERS.length; i++) if (time >= CHAPTERS[i]) idx = i;
        if (idx !== chapterRef.current) {
          chapterRef.current = idx;
          setChapter(idx);
        }
        CHAPTERS.forEach((start, i) => {
          const end = CHAPTERS[i + 1] ?? dur;
          const pct = i < idx ? 1 : i > idx ? 0 : Math.min(1, Math.max(0, (time - start) / (end - start)));
          const bar = barRefs.current[i];
          if (bar) bar.style.transform = `scaleX(${pct})`;
        });
        setVeil(!v.paused && (dur - time < 0.42 || time < 0.12));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (state === 'playing') {
      userPaused.current = true;
      v.pause();
      setState('paused');
    } else {
      userPaused.current = false;
      loadAndPlay(false);
    }
  };

  const playing = state === 'playing';

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="hero relative isolate flex min-h-[600px] h-[100svh] flex-col overflow-hidden bg-navy text-white"
    >
      {/* Film layer: poster first (no blank frame), then the video fades in once it is actually playing. */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <picture className={`hero-poster ${ready ? 'is-hidden' : ''} ${state === 'lite' || state === 'blocked' ? 'is-still' : ''}`}>
          {!PREVIEW && <source media="(max-aspect-ratio: 3/4)" type="image/webp" srcSet={media('images/poster-portrait-720.webp')} />}
          {!PREVIEW && (
            <source
              type="image/webp"
              srcSet={`${media('images/poster-landscape-1280.webp')} 1280w, ${media('images/poster-landscape-1920.webp')} 1920w`}
              sizes="100vw"
            />
          )}
          <img
            src={media(PREVIEW ? 'images/poster-landscape-1920.webp' : 'images/poster-landscape-1920.jpg')}
            alt=""
            width={1920}
            height={1080}
            {...{ fetchpriority: 'high' }}
            decoding="async"
            className="h-full w-full object-cover object-[50%_45%]"
          />
        </picture>
        <video
          ref={videoRef}
          className={`hero-video h-full w-full object-cover object-[50%_45%] ${ready ? 'is-ready' : ''}`}
          src={PREVIEW ? media('media/clinic-walkthrough-preview.mp4') : undefined}
          autoPlay={PREVIEW}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => {
            setReady(true);
            setState('playing');
          }}
          onPause={() => setState((s) => (s === 'playing' && !autoPaused.current ? 'paused' : s))}
        />
        <div className={`hero-veil ${veil ? 'is-on' : ''}`} />
      </div>
      <p className="sr-only">{t.hero.videoLabel}</p>

      {/* Scrims: top for the navigation, bottom + start side for the copy. Kept light so the film stays the hero. */}
      <div className="hero-scrim pointer-events-none absolute inset-0 -z-[5]" aria-hidden="true" />

      <div className="site-container relative flex flex-1 flex-col justify-end pb-6 pt-28 md:pb-8">
        {/* Editorial split on desktop: the headline sits low on the left, below the faces in the footage;
            the supporting copy and actions take the right-hand column. */}
        <div key={lang} className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <p className="hero-in mb-7 hidden items-center gap-3 text-[0.9375rem] font-medium text-white/85 md:flex" style={{ ['--i' as string]: 0 }}>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-light" aria-hidden="true" />
              {t.hero.identifier}
            </p>
            <h1 id="hero-title" className="display-hero font-display font-semibold">
              {t.hero.lines.map((line, i) => (
                <span key={line} className="hero-line block overflow-hidden pb-[0.08em]">
                  <span className="block" style={{ ['--i' as string]: i + 1 }}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-3">
            <p className="hero-in mt-6 max-w-[34rem] text-[1rem] leading-relaxed text-white/90 md:mt-8 md:text-[1.125rem] lg:mt-0" style={{ ['--i' as string]: 4 }}>
              {t.hero.sub}
            </p>
            <div className="hero-in mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-9" style={{ ['--i' as string]: 5 }}>
              <a href="#booking" className="btn btn-light">
                {t.hero.primary}
              </a>
              <a href="#experience" className="link-arrow group text-white">
                <span>{t.hero.secondary}</span>
                <ArrowRight className="flip-rtl h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar: trust, scroll cue, chapters of the film */}
        <div className="hero-in mt-10 flex items-end justify-between gap-6 md:mt-14" style={{ ['--i' as string]: 6 }}>
          <a
            href="#reviews"
            className="group flex items-center gap-2.5 text-[0.875rem] text-white/90 transition-colors hover:text-white md:text-[0.9375rem]"
            aria-label={t.hero.ratingLabel}
          >
            <Stars className="shrink-0 text-[0.8rem] text-[#F2C36B] md:text-[0.95rem]" />
            <span>{t.hero.rating}</span>
          </a>

          <a href="#trust" className="scroll-cue absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.75rem] text-white/75 hover:text-white lg:flex">
            <span>{t.hero.scroll}</span>
            <span className="scroll-cue__track" aria-hidden="true">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </a>

          <div className="flex items-end gap-4">
            <div aria-label={t.hero.chaptersLabel} role="group" className="hidden sm:block">
              <ol className="flex gap-3">
                {t.hero.chapters.map((label, i) => (
                  <li key={label} className="w-[7.5rem] lg:w-[9.5rem]">
                    <span
                      className={`mb-2 block truncate text-[0.8125rem] transition-colors duration-500 ${i === chapter ? 'text-white' : 'text-white/55'}`}
                      aria-current={i === chapter ? 'step' : undefined}
                    >
                      {label}
                    </span>
                    <span className="block h-[2px] overflow-hidden bg-white/25">
                      <span ref={(el) => (barRefs.current[i] = el)} className="chapter-bar block h-full bg-white" />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <button
              type="button"
              onClick={toggle}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus-visible:bg-white/25"
              aria-label={playing ? t.hero.pause : t.hero.play}
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
