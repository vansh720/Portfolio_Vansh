import { useRef } from 'react';
import { Briefcase, Check, GraduationCap, MapPin, Rocket, Target, TrendingUp } from 'lucide-react';
import { aboutFacts, profile, stats } from '../data/content';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { SectionLabel } from '../components/ui';
import { Reveal, RevealGroup, RevealItem } from '../components/motion';

const FACT_ICONS = [MapPin, Briefcase, GraduationCap, Target];

const STRENGTHS = [
  'Access rules across three user tiers',
  'Payment webhooks that settle live',
  'Queues that deliver on time',
  'Deployed on AWS, end to end',
];

const formatStat = (value, { decimals = 0, pad = 0 }) => {
  const text = value.toFixed(decimals);
  return pad ? text.padStart(pad, '0') : text;
};

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Words brighten one by one as the paragraph scrolls through the viewport.
      const split = SplitText.create('.about-text', { type: 'words' });
      gsap.fromTo(
        split.words,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.about-text', start: 'top 80%', end: 'bottom 50%', scrub: true },
        },
      );

      gsap.utils.toArray('.stat-num').forEach((el) => {
        const stat = stats[Number(el.dataset.index)];
        const counter = { v: 0 };
        el.textContent = formatStat(0, stat);
        gsap.to(counter, {
          v: stat.value,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = formatStat(counter.v, stat);
          },
        });
      });

      gsap.fromTo(
        '.stat-bar',
        { scaleX: 0 },
        { scaleX: 1, duration: 1.6, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.stats', start: 'top 88%' } },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="px-gutter py-24 md:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[clamp(48px,7vw,110px)]">
        <Reveal className="relative mx-auto w-full max-w-[520px] py-10 lg:mx-0">
          <div className="theme-accent relative flex min-h-[520px] flex-col overflow-hidden rounded-[36px] p-[clamp(28px,4vw,44px)] shadow-[0_40px_80px_-30px_var(--shadow)]">
            <div aria-hidden="true" className="rings pointer-events-none absolute -bottom-40 -right-40 size-[420px]" />
            <p className="self-start rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em]">
              How I work
            </p>
            <p className="mt-7 text-[clamp(2rem,3.4vw,2.8rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
              Software that has to <em className="font-serif font-normal">just work.</em>
            </p>
            <ul className="relative z-10 mt-auto grid gap-2.5 pt-10">
              {STRENGTHS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-[15px] font-semibold backdrop-blur-sm"
                >
                  <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-fg text-[#ff6a33]">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="absolute -right-2 top-0 flex rotate-3 items-center gap-3 rounded-[20px] border border-line bg-surface py-3 pl-3 pr-5 card-lift lg:-right-7">
            <span className="grid size-11 place-items-center rounded-[14px] bg-accent-soft text-accent-ink">
              <TrendingUp className="size-5" aria-hidden="true" />
            </span>
            <span>
              <strong className="block text-[15px] leading-tight tracking-[-0.02em]">Intern → full-time</strong>
              <small className="text-[13px] text-muted">in 3 months at {profile.company}</small>
            </span>
          </div>
          <div className="absolute -left-2 bottom-0 flex items-center gap-3 rounded-[20px] border border-line bg-surface py-3 pl-3 pr-5 card-lift lg:-left-7">
            <span className="grid size-11 place-items-center rounded-[14px] bg-accent text-on-accent">
              <Rocket className="size-5" aria-hidden="true" />
            </span>
            <span>
              <strong className="block text-[15px] leading-tight tracking-[-0.02em]">8–10 platforms live</strong>
              <small className="text-[13px] text-muted">built end-to-end</small>
            </span>
          </div>
        </Reveal>

        <div>
          <SectionLabel index="01" title="About" />
          <h2 className="mt-5 max-w-[14ch] text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
            From schema <span className="font-serif font-normal italic text-accent-ink">to cloud.</span>
          </h2>
          <p className="about-text mt-7 max-w-[52ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.7] tracking-[-0.01em] text-fg/85">
            I’m a full-stack developer who enjoys the parts that have to{' '}
            <em className="font-serif text-[1.12em] text-accent-ink">just work</em> — access rules that hold across
            three tiers of users, payment webhooks that settle in real time, and queues that send the reminder exactly
            when it should. I design the REST APIs, model the MongoDB schemas, and deploy the whole thing on AWS.
          </p>

          <RevealGroup as="dl" className="mt-9 grid gap-3 sm:grid-cols-2" stagger={0.07}>
            {aboutFacts.map((fact, i) => {
              const Icon = FACT_ICONS[i % FACT_ICONS.length];
              return (
                <RevealItem
                  key={fact.k}
                  className="flex items-start gap-3 rounded-[18px] border border-line bg-surface p-4 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_10px_30px_-14px_var(--shadow)]"
                >
                  <span className="grid size-[38px] shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{fact.k}</dt>
                    <dd className="mt-0.5 text-[15px] font-medium leading-snug tracking-[-0.01em]">{fact.v}</dd>
                  </span>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>

      <dl className="stats mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line bg-line md:mt-24 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="flex flex-col gap-3 bg-surface p-[clamp(22px,3vw,36px)]"
          >
            <dd className="order-1 flex items-baseline gap-1 text-[clamp(2.5rem,4.6vw,4rem)] font-semibold leading-none tracking-[-0.06em] tabular-nums">
              <span className="stat-num" data-index={i}>
                {formatStat(stat.value, stat)}
              </span>
              {stat.suffix && (
                <span className="font-serif text-[0.45em] font-normal italic tracking-normal text-accent-ink">{stat.suffix}</span>
              )}
            </dd>
            <div className="order-2 h-px bg-line" aria-hidden="true">
              <div className="stat-bar h-full w-1/3 origin-left bg-accent" />
            </div>
            <dt className="order-3 max-w-[24ch] text-sm leading-snug text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
