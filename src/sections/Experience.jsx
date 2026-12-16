import { useRef } from 'react';
import { Award } from 'lucide-react';
import { certifications, experience } from '../data/content';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { SectionLabel } from '../components/ui';
import { Reveal, RevealText } from '../components/motion';

export default function Experience() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        '.tl-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl-list', start: 'top 65%', end: 'bottom 65%', scrub: true } },
      );

      gsap.utils.toArray('.tl-item').forEach((item) => {
        gsap.from(item.querySelector('.tl-body'), {
          y: 40,
          autoAlpha: 0,
          filter: 'blur(10px)',
          duration: 1.1,
          ease: 'expo.out',
          clearProps: 'filter',
          scrollTrigger: { trigger: item, start: 'top 85%' },
        });
        ScrollTrigger.create({ trigger: item, start: 'top 65%', toggleClass: { targets: item, className: 'is-on' } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="experience" className="px-gutter py-24 md:py-32">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionLabel index="04" title="Experience" />
          <RevealText as="h2" className="mt-5 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1] tracking-[-0.045em]">
            Training room <br />
            to <span className="font-serif font-normal italic text-accent-ink">production.</span>
          </RevealText>
          <Reveal as="p" delay={0.1} className="mt-5 max-w-[40ch] text-[15px] leading-relaxed text-muted">
            Structured MERN training, then a stipend internship, then a full-time role at Bexo.ai — all inside a year.
          </Reveal>

          <Reveal delay={0.2} className="mt-8 rounded-[24px] border border-line bg-surface p-5 card-lift">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <Award className="size-4 text-accent-ink" aria-hidden="true" /> Certifications
            </p>
            <ul className="mt-3 divide-y divide-line">
              {certifications.map((cert) => (
                <li key={cert.title} className="py-3">
                  <p className="text-[15px] font-semibold tracking-[-0.01em]">{cert.title}</p>
                  <p className="text-[13px] text-muted">{cert.by}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="tl-list relative lg:col-span-7">
          <span aria-hidden="true" className="absolute bottom-3 left-[10px] top-3 w-0.5 rounded-full bg-line">
            <span className="tl-fill block h-full w-full origin-top rounded-full bg-[linear-gradient(180deg,var(--accent),var(--accent-ink))]" />
          </span>
          <ol>
            {experience.map((item) => (
              <li key={`${item.role}-${item.period}`} className="tl-item relative pb-6 pl-12 last:pb-0 md:pb-8">
                <span aria-hidden="true" className="tl-dot absolute left-0 top-7 size-[22px] rounded-full border-2 border-line bg-bg" />
                <div className="tl-body rounded-[24px] border border-line bg-surface p-6 card-lift transition-[border-color] duration-300 hover:border-accent/40 md:p-7">
                  <p className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {item.period}
                    {item.current && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-0.5 text-fg">
                        <span className="live-dot" aria-hidden="true" /> Now
                      </span>
                    )}
                  </p>
                  <h3 className="mt-2.5 text-[clamp(1.2rem,1.8vw,1.5rem)] font-semibold leading-tight tracking-[-0.03em]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-accent-ink">
                    {item.org} <span className="font-normal text-muted">· {item.place}</span>
                  </p>
                  {item.points.length > 0 && (
                    <ul className="mt-4 max-w-[62ch] space-y-2.5 text-[15px] leading-relaxed text-muted">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
