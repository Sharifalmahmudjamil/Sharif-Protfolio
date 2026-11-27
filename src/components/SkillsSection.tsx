import {useState} from 'react';
import {Briefcase, Code2, Globe, MessageSquare} from 'lucide-react';
import {SKILL_CATEGORIES} from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Briefcase> = {
  'business-sales': Briefcase,
  marketplace: Globe,
  'project-comm': MessageSquare,
  technical: Code2,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="bg-[#F3F5F9] py-20 text-slate-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2563EB]">
              Technical &amp; Professional Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl text-balance">
              Commercial Execution Strengthened by Technical Literacy
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[#0B1220] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === category.id
                    ? 'bg-[#0B1220] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleCategories.map((category) => {
            const IconComponent = CATEGORY_ICONS[category.id] ?? Briefcase;
            return (
              <article
                key={category.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3.5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B1220] sm:text-xl">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F3F5F9] text-[#2563EB]">
                    <IconComponent className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-[#F3F5F9]/60 px-3 py-2 text-xs font-medium text-slate-800 sm:text-sm"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{skill}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
