import {VISION_STATEMENT} from '../data/portfolioData';

export function TestimonialsAndVisionSection() {
  return (
    <section id="vision" className="bg-white py-20 text-slate-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-[#F3F5F9]/70 p-8 sm:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#2563EB]">
                Career Goals &amp; Professional Vision
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl text-balance">
                {VISION_STATEMENT.heading}
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-700 lg:col-span-7">
              {VISION_STATEMENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
