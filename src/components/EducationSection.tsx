import {Award, GraduationCap} from 'lucide-react';
import {CERTIFICATION_DATA, EDUCATION_DATA} from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="bg-white py-20 text-slate-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#2563EB]">
            Education &amp; Certifications
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl text-balance">
            Academic Foundation in Computer Science &amp; Modern Web Engineering
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Academic Degree */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F3F5F9]/60 p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2563EB]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <span>Academic Degree</span>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-slate-600">
                  {EDUCATION_DATA.period}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[#0B1220]">
                {EDUCATION_DATA.degree}
              </h3>
              <p className="mt-1.5 text-base font-medium text-slate-700">
                {EDUCATION_DATA.institution}
              </p>

              <p className="mt-3 font-mono-tabular text-sm font-semibold text-[#0B1220]">
                CGPA: {EDUCATION_DATA.cgpa}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5">
                {EDUCATION_DATA.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Certification */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F3F5F9]/60 p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2563EB]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                  <span>Professional Certification</span>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-slate-600">
                  ID: {CERTIFICATION_DATA.credentialId}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[#0B1220]">
                {CERTIFICATION_DATA.title}
              </h3>
              <p className="mt-1.5 text-base font-medium text-slate-700">
                {CERTIFICATION_DATA.issuer} · {CERTIFICATION_DATA.cohort}
              </p>

              <p className="mt-3 font-mono-tabular text-sm font-semibold text-[#0B1220]">
                Credential ID: {CERTIFICATION_DATA.credentialId}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5">
                {CERTIFICATION_DATA.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
