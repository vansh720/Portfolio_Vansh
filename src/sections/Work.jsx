import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { projects } from '../data/content';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { scrollToTarget, trackPointer } from '../lib/utils';
import { Button, SectionLabel } from '../components/ui';
import { Reveal, RevealText } from '../components/motion';
import ProjectVisual from '../components/visuals/ProjectVisual';

const TOTAL = String(projects.length).padStart(2, '0');

function ProjectCard({ project }) {
  return (
    <article
      onPointerMove={trackPointer}
      className="work-card glow-card group relative grid origin-top overflow-hidden rounded-[36px] border border-line bg-surface shadow-[0_40px_80px_-40px_var(--shadow)] lg:min-h-[600px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]"
    >
      <span aria-hidden="true" className="work-shade pointer-events-none absolute inset-0 z-30 rounded-[inherit] bg-bg opacity-0" />

      <div className="flex flex-col gap-6 p-[clamp(24px,3.4vw,46px)] max-lg:order-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[17px] font-semibold tracking-[-0.02em] text-accent-ink">
            {project.index} <span className="text-[0.85em] font-medium text-muted">/ {TOTAL}</span>
          </p>
          <ul className="flex flex-wrap gap-1.5">
            <li className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-semibold">{project.kind}</li>
            <li className="inline-flex items-center gap-2 rounded-full bg-signal/15 px-3 py-1 text-xs font-semibold text-fg">
              <span className="live-dot" aria-hidden="true" /> Live
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.05em]">{project.title}</h3>
          <p className="mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-muted">{project.description}</p>
        </div>

        {project.metric && (
          <div className="flex items-center gap-4 rounded-[18px] border border-accent/20 bg-accent-soft px-[18px] py-3.5">
            <strong className="shrink-0 text-[clamp(2rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.05em] text-accent-ink">
              {project.metric.value}
            </strong>
            <span className="text-[15px] font-medium leading-snug">{project.metric.label}</span>
          </div>
        )}

        <ul className="grid gap-2.5">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h.title} className="flex gap-3 text-[15px] leading-snug">
              <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </span>
              {h.title}
            </li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line bg-bg/40 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em]">
              {tag}
            </li>
          ))}
        </ul>

        <div className="relative z-20 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold"
            data-cursor="view"
            data-cursor-label="Case study"
          >
            Read case study
            <span className="grid size-8 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-mono text-[11px] text-muted underline-offset-4 hover:text-accent-ink hover:underline"
            >
              {link.label}
              <ArrowUpRight className="size-3" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>

      <Link
        to={`/work/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        data-cursor="view"
        data-cursor-label="Case study"
        className="relative m-2.5 block min-h-[340px] overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_20%_15%,color-mix(in_oklab,var(--fg)_6%,transparent),transparent_45%),linear-gradient(160deg,var(--surface-2),color-mix(in_oklab,var(--accent)_14%,var(--surface)))] max-lg:order-1 md:min-h-[420px] lg:m-3"
      >
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(#000_30%,transparent_80%)]" />
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
          <ProjectVisual type={project.visual} />
        </div>
      </Link>
    </article>
  );
}

export default function Work() {
  const { lenis } = useApp();
  const section = useRef(null);

  // Cards stack: each one pins under the nav, and sinks back as the next slides over it.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray('.work-card');
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const depth = cards.length - i;
        const scrub = { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true };
        gsap.to(card, { scale: 1 - depth * 0.035, ease: 'none', scrollTrigger: scrub });
        gsap.to(card.querySelector('.work-shade'), { opacity: 0.45, ease: 'none', scrollTrigger: scrub });
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} id="work" className="relative px-gutter py-24 md:py-32">
      <div className="mb-[clamp(44px,6vw,72px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div>
          <SectionLabel index="02" title="Selected work" />
          <RevealText as="h2" className="mt-5 max-w-[14ch] text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
            Shipped, live, <span className="font-serif font-normal italic text-accent-ink">in production.</span>
          </RevealText>
        </div>
        <Reveal as="p" delay={0.15} className="max-w-[40ch] text-[15px] leading-relaxed text-muted">
          Two platforms built end-to-end — from the data model and REST APIs to payments, queues and AWS.
        </Reveal>
      </div>

      <div className="flex flex-col gap-10">
        {projects.map((project, i) => (
          <div key={project.slug} className="sticky" style={{ top: `calc(96px + ${i * 22}px)` }}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      <Reveal className="theme-accent relative mt-[clamp(56px,8vw,96px)] flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[36px] p-[clamp(28px,4vw,56px)] md:flex-row md:items-end">
        <div aria-hidden="true" className="rings pointer-events-none absolute -bottom-56 -right-40 size-[560px]" />
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em]">{String(projects.length + 1).padStart(2, '0')} / What’s next</p>
          <p className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1] tracking-[-0.05em]">
            Your product <span className="font-serif font-normal italic">could be next.</span>
          </p>
        </div>
        <div className="relative">
          <Button
            href="#contact"
            variant="ink"
            icon={ArrowRight}
            dir="right"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(lenis, '#contact');
            }}
          >
            Start a conversation
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
