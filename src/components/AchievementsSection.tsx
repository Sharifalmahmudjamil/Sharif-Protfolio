import {useEffect, useRef, useState} from 'react';
import {useInView, useReducedMotion} from 'motion/react';
import {ACHIEVEMENTS_DETAILED} from '../data/portfolioData';

function AnimatedStat({
  target,
  prefix = '',
  suffix = '',
  fallback,
}: {
  target?: number;
  prefix?: string;
  suffix?: string;
  fallback: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once: true, margin: '-40px'});
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === undefined || !inView) return;
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReducedMotion, target]);

  if (target === undefined) {
    return <span ref={ref}>{fallback}</span>;
  }

  return (
    <span ref={ref}>
      {prefix}
      {inView ? count : target}
      {suffix}
    </span>
  );
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="bg-[#0B1220] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#60A5FA]">
            Key Achievements &amp; Business Impact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Measurable Commercial Outcomes Backed by Reliable Execution
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Every figure below reflects verified work across international client acquisition, scope negotiation, and delivery coordination at SM Technology.
          </p>
        </div>

        {/* Bento Impact Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {ACHIEVEMENTS_DETAILED.map((item, idx) => {
            const isPrimary = idx < 2;
            return (
              <article
                key={item.index}
                className={`rounded-2xl border border-white/10 bg-[#111827] p-6 sm:p-8 ${
                  isPrimary ? 'lg:col-span-6' : 'lg:col-span-6'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <p className="font-mono-tabular text-xs font-medium text-[#60A5FA]">
                      Achievement {item.index}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-mono-tabular text-3xl font-bold tracking-tight text-white sm:text-4xl shrink-0">
                    {item.index === '01' ? (
                      <AnimatedStat target={120} prefix="$" suffix="K+" fallback={item.metric} />
                    ) : item.index === '02' ? (
                      <AnimatedStat target={400} suffix="+" fallback={item.metric} />
                    ) : (
                      item.metric
                    )}
                  </p>
                </div>

                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  {item.description}
                </p>

                {item.attributionNote && (
                  <p className="mt-4 rounded-xl border border-white/10 bg-[#0B1220] p-4 text-sm leading-relaxed text-slate-300">
                    {item.attributionNote}
                  </p>
                )}

                <div className="mt-6">
                  <p className="text-xs font-medium text-slate-400">Key Focus Areas</p>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {item.drivers.map((driver) => (
                      <div
                        key={driver}
                        className="flex items-center gap-2 text-sm text-slate-200"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{driver}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
