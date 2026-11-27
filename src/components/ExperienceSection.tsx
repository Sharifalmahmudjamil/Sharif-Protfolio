import {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight, Briefcase, CheckCircle2, ChevronLeft, ChevronRight} from 'lucide-react';
import {CAREER_STAGES, RESPONSIBILITY_GROUPS} from '../data/portfolioData';

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  // Default to Current Position (Executive of Sales, index 2)
  const [activeIndex, setActiveIndex] = useState<number>(CAREER_STAGES.length - 1);
  const activeStage = CAREER_STAGES[activeIndex] ?? CAREER_STAGES[CAREER_STAGES.length - 1];

  return (
    <section id="experience" className="bg-[#F3F5F9] py-20 text-slate-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#2563EB]">
              Career Journey &amp; Professional Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl text-balance">
              Progressive Growth Across Three Commercial Roles
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Starting as a Sales Executive at SM Technology, advancing to Key Account Manager after one year of performance and growth, and currently serving as Executive of Sales.
            </p>
          </div>
          <div className="shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left lg:text-right">
            <p className="text-xs font-medium text-slate-500">SM Technology</p>
            <p className="mt-0.5 font-mono-tabular text-sm font-semibold text-[#0B1220]">
              August 2024 – Present
            </p>
          </div>
        </div>

        {/* Premium 3-Stage Interactive Career Timeline */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Interactive Career Progression · SM Technology
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0B1220]">
                From Initial Sales Role to Executive of Sales
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                disabled={activeIndex === 0}
                aria-label="Previous career stage"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-tabular px-2 text-xs font-semibold text-slate-600">
                Stage {activeStage.stepNumber} / 0{CAREER_STAGES.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => Math.min(CAREER_STAGES.length - 1, prev + 1))
                }
                disabled={activeIndex === CAREER_STAGES.length - 1}
                aria-label="Next career stage"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Progression Track (Step 1 -> Step 2 -> Step 3) */}
          <div
            role="tablist"
            aria-label="Career progression timeline"
            className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            {CAREER_STAGES.map((stage, index) => {
              const isSelected = index === activeIndex;
              const isCurrent = stage.statusLabel === 'Current Position';
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={`relative flex flex-col justify-between rounded-xl border p-5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#2563EB] bg-[#0B1220] text-white'
                      : 'border-slate-200 bg-[#F3F5F9]/70 text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-tabular text-xs font-semibold ${
                          isSelected ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                        }`}
                      >
                        {stage.stepNumber} · {stage.statusLabel}
                      </span>
                      {index < CAREER_STAGES.length - 1 && (
                        <ArrowRight
                          className={`hidden h-4 w-4 md:block ${
                            isSelected ? 'text-[#60A5FA]' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <p className="mt-2.5 font-display text-lg font-bold">
                      {stage.role}
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        isSelected ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {stage.progressionContext}
                    </p>
                  </div>

                  <div
                    className={`mt-4 pt-3 border-t text-xs font-medium ${
                      isSelected
                        ? 'border-white/15 text-[#60A5FA]'
                        : isCurrent
                          ? 'border-slate-200 text-[#2563EB]'
                          : 'border-slate-200 text-slate-500'
                    }`}
                  >
                    {isCurrent
                      ? 'Active Designation'
                      : stage.statusLabel === 'Previous Position'
                        ? 'Promoted After 1 Year'
                        : 'Career Foundation'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detailed Narrative */}
          <motion.div
            key={activeStage.id}
            initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-6 rounded-xl border border-slate-200 bg-[#F3F5F9]/70 p-6 sm:p-8"
          >
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#2563EB]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#2563EB]">
                    Stage {activeStage.stepNumber} · {activeStage.statusLabel}
                  </p>
                  <h4 className="font-display text-xl font-bold text-[#0B1220]">
                    {activeStage.role} — {activeStage.company}
                  </h4>
                </div>
              </div>

              <span className="font-mono-tabular text-xs font-semibold text-slate-600">
                {activeStage.progressionContext}
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-slate-800">
              {activeStage.summary}
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-500">
                Key Responsibilities &amp; Growth Focus
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                {activeStage.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* 12 Core Responsibilities Grouped Cleanly */}
        <div className="mt-12">
          <h3 className="font-display text-2xl font-bold text-[#0B1220]">
            Core Responsibilities &amp; Scope of Impact
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Cumulative experience across IT sales, Key Account Management, and Executive of Sales operations at SM Technology.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {RESPONSIBILITY_GROUPS.map((group) => (
              <article
                key={group.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h4 className="font-display text-lg font-bold text-[#0B1220]">
                  {group.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {group.description}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
