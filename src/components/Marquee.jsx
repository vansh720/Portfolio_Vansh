import { useRef } from 'react';
import { SiDocker, SiExpress, SiFirebase, SiGithub, SiMongodb, SiNextdotjs, SiNodedotjs, SiRazorpay, SiReact, SiRedis } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { TbBrandReactNative, TbBrandTwilio } from 'react-icons/tb';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';

const LOGOS = [
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'Express', icon: SiExpress },
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'React Native', icon: TbBrandReactNative },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'AWS', icon: FaAws },
  { name: 'Docker', icon: SiDocker },
  { name: 'Redis', icon: SiRedis },
  { name: 'Razorpay', icon: SiRazorpay },
  { name: 'Twilio', icon: TbBrandTwilio },
  { name: 'Firebase', icon: SiFirebase },
  { name: 'GitHub', icon: SiGithub },
];

function LogoRow({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {LOGOS.map(({ name, icon: Icon }) => (
        <li
          key={name}
          className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-surface/50 px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:text-fg"
        >
          <Icon className="size-4" aria-hidden="true" />
          {name}
        </li>
      ))}
    </ul>
  );
}

/** A logo strip that scrolls on its own; scroll speed pushes and leans it. */
export default function Marquee() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tween = gsap.fromTo('.mq-track', { xPercent: -50 }, { xPercent: 0, duration: 44, ease: 'none', repeat: -1 });
      const skewTarget = root.current.querySelector('.mq-skew');
      const trigger = ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top' });

      let lastY = window.scrollY;
      let direction = 1;
      let speed = 1;
      let skew = 0;
      const tick = () => {
        const y = window.scrollY;
        const dy = y - lastY;
        lastY = y;
        if (!trigger.isActive) return;
        if (dy !== 0) direction = dy > 0 ? 1 : -1;
        const target = direction * (1 + Math.min(Math.abs(dy) * 0.2, 4));
        speed += (target - speed) * 0.08;
        tween.timeScale(speed);
        skew += (gsap.utils.clamp(-5, 5, -dy * 0.25) - skew) * 0.12;
        gsap.set(skewTarget, { skewX: skew });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Technologies I work with" className="relative overflow-hidden py-10 md:py-14">
      <p className="sr-only">{LOGOS.map((l) => l.name).join(', ')}</p>
      <div className="mask-x" aria-hidden="true">
        <div className="mq-skew">
          <div className="mq-track flex w-max">
            <LogoRow />
            <LogoRow hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
