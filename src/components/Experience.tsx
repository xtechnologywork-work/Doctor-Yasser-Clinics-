import { Armchair, HeartHandshake, Lock, Play, Stethoscope } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { openTour } from '../lib/events';
import { Picture } from './Picture';

const ICONS = [HeartHandshake, Stethoscope, Lock, Armchair];

export function Experience() {
  const { t } = useLang();
  const g = t.experience.gallery;
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-deep py-24 text-ivory md:py-36">
      <div className="site-container">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal-group>
            <h2 id="experience-title" data-reveal className="h2 text-white">
              {t.experience.heading}
            </h2>
            <p data-reveal className="mt-8 max-w-[30rem] text-[1.125rem] leading-[1.7] text-ivory/90 md:text-[1.25rem]">
              {t.experience.intro}
            </p>
            <button data-reveal type="button" onClick={openTour} className="btn btn-light mt-10">
              <Play className="h-4 w-4" aria-hidden="true" />
              {t.experience.watch}
            </button>
          </div>

          <ul className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:pt-2" data-reveal-group>
            {t.experience.pillars.map((p, i) => {
              const Icon = ICONS[i];
              return (
                <li key={p.title} data-reveal>
                  <Icon className="h-6 w-6 text-teal-light" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-5 font-display text-[1.5rem] font-semibold leading-snug tracking-[-0.015em] text-white md:text-[1.75rem]">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-[24rem] text-[1.0625rem] leading-[1.65] text-ivory/85">{p.text}</p>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Inside the clinic: stills from the walkthrough film */}
        <div className="mt-20 md:mt-28" aria-label={t.experience.galleryLabel} role="region">
          <div className="grid gap-3 md:grid-cols-12" data-reveal-group>
            <figure data-reveal className="gallery-item md:col-span-8">
              <button type="button" onClick={openTour} className="group relative block w-full overflow-hidden text-start" aria-label={t.experience.watch}>
                <div className="aspect-[16/10] md:aspect-auto md:h-[min(62vh,640px)]">
                  <Picture name="reception" alt={g.reception.alt} sizes="(min-width: 768px) 66vw, 100vw" imgClassName="gallery-img h-full w-full object-cover" />
                </div>
                <span className="absolute bottom-5 start-5 grid h-16 w-16 place-items-center rounded-full bg-white text-navy transition-transform duration-500 ease-out group-hover:scale-110 md:bottom-8 md:start-8 md:h-20 md:w-20">
                  <Play className="h-6 w-6 translate-x-[2px] fill-current" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="gallery-caption">{g.reception.caption}</figcaption>
            </figure>
            <figure data-reveal className="gallery-item md:col-span-4">
              <div className="aspect-[4/5] overflow-hidden md:aspect-auto md:h-[min(62vh,640px)]">
                <Picture name="office" alt={g.office.alt} sizes="(min-width: 768px) 33vw, 100vw" imgClassName="gallery-img h-full w-full object-cover" position="50% 60%" />
              </div>
              <figcaption className="gallery-caption">{g.office.caption}</figcaption>
            </figure>
            <figure data-reveal className="gallery-item md:col-span-4">
              <div className="aspect-[4/3] overflow-hidden md:aspect-auto md:h-[min(40vh,400px)]">
                <Picture name="lounge" alt={g.lounge.alt} sizes="(min-width: 768px) 33vw, 100vw" imgClassName="gallery-img h-full w-full object-cover" />
              </div>
              <figcaption className="gallery-caption">{g.lounge.caption}</figcaption>
            </figure>
            <figure data-reveal className="gallery-item md:col-span-5">
              <div className="aspect-[4/3] overflow-hidden md:aspect-auto md:h-[min(40vh,400px)]">
                <Picture name="consultation" alt={g.consultation.alt} sizes="(min-width: 768px) 42vw, 100vw" imgClassName="gallery-img h-full w-full object-cover" />
              </div>
              <figcaption className="gallery-caption">{g.consultation.caption}</figcaption>
            </figure>
            <figure data-reveal className="gallery-item md:col-span-3">
              <div className="aspect-[4/3] overflow-hidden md:aspect-auto md:h-[min(40vh,400px)]">
                <Picture name="lusail-view" alt={g.view.alt} sizes="(min-width: 768px) 25vw, 100vw" imgClassName="gallery-img h-full w-full object-cover" />
              </div>
              <figcaption className="gallery-caption">{g.view.caption}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
