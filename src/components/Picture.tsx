import { PREVIEW, img, stills } from '../lib/media';

interface Props {
  name: keyof typeof stills | string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** CSS object-position, e.g. '50% 40%'. */
  position?: string;
}

/** Responsive still with WebP + JPEG fallback, intrinsic size set to avoid layout shift. */
export function Picture({ name, alt, sizes, className = '', imgClassName = '', priority = false, position }: Props) {
  const s = stills[name];
  const srcset = (ext: 'webp' | 'jpg') => s.widths.map((w) => `${img(name, w, ext)} ${w}w`).join(', ');
  const largest = s.widths[s.widths.length - 1];
  if (PREVIEW) {
    return (
      <picture className={className}>
        <img
          src={img(name, largest, 'webp')}
          alt={alt}
          width={s.w}
          height={s.h}
          decoding="async"
          className={imgClassName}
          style={position ? { objectPosition: position } : undefined}
        />
      </picture>
    );
  }
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={srcset('webp')} sizes={sizes} />
      <img
        src={img(name, largest, 'jpg')}
        srcSet={srcset('jpg')}
        sizes={sizes}
        alt={alt}
        width={s.w}
        height={s.h}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={imgClassName}
        style={position ? { objectPosition: position } : undefined}
      />
    </picture>
  );
}
