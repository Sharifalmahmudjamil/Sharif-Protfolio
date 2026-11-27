import {useState} from 'react';
import {ChevronDown, ChevronUp} from 'lucide-react';
import {CASE_STUDIES} from '../data/portfolioData';

export function CaseStudiesSection() {
  const [expandedId, setExpandedId] = useState<string>(CASE_STUDIES[0].id);

  const toggleCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="case-studies" className="bg-[#F3F5F9] py-20 text-slate-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#2563EB]">Sales Case Studies</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl text-balance">
            Turning Constrained Budgets and Complex Scopes Into Closed Agreements
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Real-world examples demonstrating consultative discovery, value-based negotiation, and transparent account ownership—clearly distinguishing commercial leadership from technical team delivery.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {CASE_STUDIES.map((cs) => {
            const isExpanded = expandedId === cs.id;
            return (
              <article
                key={cs.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(cs.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left hover:bg-slate-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono-tabular font-semibold text-[#2563EB]">
                        {cs.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{cs.clientRegion}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular font-semibold text-[#0B1220]">
                        {cs.outcomeBadge}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#0B1220] sm:text-2xl">
                      {cs.title}
                    </h3>
                  </div>

                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600">
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-3.5">
                  <span className="text-xs font-bold text-[#0B1220]">
                    Key Skills:
                  </span>
                  {cs.skillsApplied.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#2563EB]/25 bg-[#EFF6FF] px-2.5 py-1 text-xs font-semibold text-[#1D4ED8]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-200 px-6 py-6 sm:px-8">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <p className="font-mono-tabular text-xs font-semibold text-[#2563EB]">
                          01. Challenge
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                          {cs.challenge}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-tabular text-xs font-semibold text-[#2563EB]">
                          02. Strategy
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                          {cs.strategy}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-tabular text-xs font-semibold text-[#2563EB]">
                          03. Action
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                          {cs.action}
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-[#F3F5F9] p-4">
                        <p className="font-mono-tabular text-xs font-semibold text-[#0B1220]">
                          04. Outcome
                        </p>
                        <p className="mt-2 text-sm font-medium leading-relaxed text-[#0B1220]">
                          {cs.outcome}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 md:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 p-4">
                        <p className="text-xs font-semibold text-[#0B1220]">
                          My Contribution (Sales &amp; Account Management)
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {cs.personalContribution}
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-200 p-4">
                        <p className="text-xs font-semibold text-[#0B1220]">
                          Development Team Contribution
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {cs.teamContribution}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
