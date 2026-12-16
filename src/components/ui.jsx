import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { cn } from '../lib/utils';
import { Scramble } from './motion';

/** The eight-spoke mark used as the brand motif. */
export function Asterisk({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <line x1="12" y1="2.5" x2="12" y2="21.5" />
        <line x1="2.5" y1="12" x2="21.5" y2="12" />
        <line x1="5.3" y1="5.3" x2="18.7" y2="18.7" />
        <line x1="18.7" y1="5.3" x2="5.3" y2="18.7" />
      </g>
    </svg>
  );
}

/** Eyebrow chip that opens each section: ringed dot, index and a scrambled title. */
export function SectionLabel({ index, title, className }) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2.5 rounded-full border border-line bg-surface py-1.5 pl-2.5 pr-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted card-lift',
        className,
      )}
    >
      <span className="size-2 rounded-full bg-accent shadow-[0_0_0_4px_var(--accent-soft)]" aria-hidden="true" />
      <span className="text-accent-ink">{index}</span>
      <span className="h-3 w-px bg-line" aria-hidden="true" />
      <Scramble text={title} className="text-fg" />
    </p>
  );
}

/** Text that rolls up to a duplicate on hover of the nearest `.group`. */
export function RollText({ children }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/** Pulls its child toward the pointer on fine-pointer devices. */
export function Magnetic({ children, strength = 0.25, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    let rect = null;

    const onEnter = () => {
      rect = el.getBoundingClientRect();
    };
    const onMove = (e) => {
      rect ??= el.getBoundingClientRect();
      xTo((e.clientX - (rect.left + rect.width / 2)) * strength);
      yTo((e.clientY - (rect.top + rect.height / 2)) * strength);
    };
    const onLeave = () => {
      rect = null;
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(el);
    };
  }, [strength]);

  return (
    <span ref={ref} className={cn('inline-block', className)}>
      {children}
    </span>
  );
}

/**
 * Pill button with a shine sweep, rolling label and an icon that slides out and back in.
 * `as` can be 'a', 'button' or a router Link.
 */
export function Button({
  as: Comp = 'a',
  variant = 'accent',
  size,
  icon: Icon = ArrowUpRight,
  dir,
  magnetic = true,
  className,
  children,
  ...props
}) {
  const button = (
    <Comp className={cn('btn group', `btn-${variant}`, size === 'sm' && 'btn-sm', className)} {...props}>
      <RollText>{children}</RollText>
      {Icon && (
        <span className="btn-icon" data-dir={dir} aria-hidden="true">
          <Icon />
          <Icon />
        </span>
      )}
    </Comp>
  );
  return magnetic ? <Magnetic>{button}</Magnetic> : button;
}

const istFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

/** Current time in India, refreshed every few seconds. */
export function LocalClock({ className }) {
  const [time, setTime] = useState(() => istFormatter.format(new Date()));

  useEffect(() => {
    const id = setInterval(() => setTime(istFormatter.format(new Date())), 5000);
    return () => clearInterval(id);
  }, []);

  return <time className={cn('tabular-nums', className)}>{time}</time>;
}
