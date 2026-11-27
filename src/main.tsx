import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import '@fontsource-variable/inter';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css';
import './styles/index.css';
import App from './App';
import { LanguageProvider, detectLang } from './i18n/LanguageContext';
import { PREVIEW } from './lib/media';

if (PREVIEW) {
  const w = window as unknown as { __PREVIEW_VIDEO?: string };
  const el = document.querySelector<HTMLVideoElement>('video.hero-video');
  const data = el?.getAttribute('src');
  if (data) {
    w.__PREVIEW_VIDEO = data;
    // Blob URLs play more reliably than large data: URLs (notably on iOS).
    fetch(data)
      .then((r) => r.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        w.__PREVIEW_VIDEO = url;
        const v = document.querySelector<HTMLVideoElement>('video.hero-video');
        if (v && v.getAttribute('src')?.startsWith('data:')) {
          const t = v.currentTime;
          const playing = !v.paused;
          v.src = url;
          v.currentTime = t;
          if (playing) v.play().catch(() => undefined);
        }
      })
      .catch(() => undefined);
  }
}

const container = document.getElementById('root')!;
const lang = detectLang();
const tree = (
  <StrictMode>
    <LanguageProvider initial={lang}>
      <App />
    </LanguageProvider>
  </StrictMode>
);

// The HTML is prerendered in English. Hydrate it for English visitors; render fresh for Arabic.
if (lang === 'en' && container.hasChildNodes()) hydrateRoot(container, tree);
else createRoot(container).render(tree);
