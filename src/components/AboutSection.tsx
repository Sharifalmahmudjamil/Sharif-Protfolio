import {ABOUT_CONTENT, PROFILE_CONFIG} from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 text-slate-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Clean Large Editorial Portrait & Consultation Backdrop */}
          <div className="space-y-6 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1220] text-white">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-11-27_at_5.07.32_PM_ff764225.jpeg"
                alt="Sharif Al Mahmud Jamil — Executive of Sales at SM Technology"
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover object-top"
              />
              <div className="border-t border-white/10 p-6">
                <p className="text-xs font-medium text-[#60A5FA]">
                  {PROFILE_CONFIG.name} · {PROFILE_CONFIG.location}
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold text-white">
                  BSc in Computer Science &amp; Engineering + Commercial IT Sales
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Combining academic technical grounding with real-world marketplace and key account experience so clients get solutions that fit both their strategy and budget.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F3F5F9]">
              <img
                src="/assets/aistudio/Bridging_Business_and_Engineering_80ff697d.png"
                alt="Bridge Between Business and Engineering workflow connecting client goals to software delivery"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain bg-white"
              />
              <div className="border-t border-slate-200 p-5">
                <p className="text-xs font-medium text-[#2563EB]">
                  Bridge Between Business &amp; Engineering
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  Translating international client goals into actionable specifications for design and software engineering teams.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Core Expertise */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#2563EB]">About Me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl text-balance">
              {ABOUT_CONTENT.title}
            </h2>
            <p className="mt-5 text-lg font-medium leading-relaxed text-slate-800">
              {ABOUT_CONTENT.lead}
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-slate-200 bg-[#F3F5F9]/70 p-5"
                >
                  <p className="font-mono-tabular text-xs font-semibold text-[#2563EB]">
                    0{idx + 1}.
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-[#0B1220]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
