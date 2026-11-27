/** Paths are relative so the build works from any folder or host path. */
/** Single-file preview build (npm run build:preview): assets are embedded and looked up here. */
export const PREVIEW = import.meta.env.VITE_PREVIEW === '1';

interface PreviewWindow {
  __PREVIEW_VIDEO?: string;
  __ASSETS?: Record<string, string>;
}

export const media = (path: string) => {
  const p = path.replace(/^\.?\//, '');
  if (PREVIEW && typeof window !== 'undefined') {
    const w = window as unknown as PreviewWindow;
    if (p.startsWith('media/') && w.__PREVIEW_VIDEO) return w.__PREVIEW_VIDEO;
    const m = p.match(/^images\/(.+)-\d+\.(webp|jpg)$/);
    if (m && w.__ASSETS?.[m[1]]) return w.__ASSETS[m[1]];
  }
  return `./${p}`;
};

export const img = (base: string, width: number, ext: 'webp' | 'jpg') => media(`images/${base}-${width}.${ext}`);

/** Available widths for each still extracted from the walkthrough film. */
export const stills: Record<string, { widths: number[]; w: number; h: number }> = {
  reception: { widths: [960, 1600], w: 1600, h: 900 },
  consultation: { widths: [960, 1600], w: 1600, h: 900 },
  doctor: { widths: [560, 864], w: 864, h: 1080 },
  examination: { widths: [640], w: 640, h: 760 },
  corridor: { widths: [720], w: 720, h: 1000 },
  lounge: { widths: [680], w: 680, h: 600 },
  'lusail-view': { widths: [560], w: 560, h: 540 },
  office: { widths: [440], w: 440, h: 1040 },
};
