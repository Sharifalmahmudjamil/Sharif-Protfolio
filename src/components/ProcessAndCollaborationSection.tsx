import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {COLLABORATION_PIPELINE, WORKING_PROCESS} from '../data/portfolioData';

export function ProcessAndCollaborationSection() {
  const [activeStep, setActiveStep] = useState<string>(WORKING_PROCESS[0].step);
  const currentStep =
    WORKING_PROCESS.find((item) => item.step === activeStep) ?? WORKING_PROCESS[0];

  return (
    <section id="process" className="bg-white py-20 text-slate-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: 6-Step Working Process */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#2563EB]">My Working Process</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl text-balance">
            From First Conversation to Successful Delivery.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            A structured six-stage workflow designed to eliminate ambiguity between international client expectations and technical implementation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {WORKING_PROCESS.map((item) => {
              const isActive = item.step === currentStep.step;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  className={`rounded-xl border p-5 text-left transition-colors ${
                    isActive
                      ? 'border-[#2563EB] bg-[#0B1220] text-white'
                      : 'border-slate-200 bg-[#F3F5F9]/70 text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <p
                    className={`font-mono-tabular text-xs font-semibold ${
                      isActive ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                    }`}
                  >
                    Step {item.step}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-bold">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isActive ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Step Deep Dive Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F3F5F9] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono-tabular text-xs font-semibold text-[#2563EB]">
                Active Stage · Step {currentStep.step} of 06
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1220]">
                {currentStep.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {currentStep.summary}
              </p>

              <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold text-[#0B1220]">
                    Client-Facing Focus
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {currentStep.clientTouchpoint}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold text-[#0B1220]">
                    Internal Technical Alignment
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {currentStep.internalAlignment}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
              <span>Select any stage to inspect workflow details</span>
              <span className="font-mono-tabular font-semibold text-[#0B1220]">
                {currentStep.step} / 06
              </span>
            </div>
          </div>
        </div>

        {/* Part 2: Leadership & Collaboration Pipeline */}
        <div className="mt-20 border-t border-slate-200 pt-16">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#2563EB]">
              Leadership &amp; Collaboration
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl text-balance">
              Connecting Business Goals with Technical Execution.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Effective coordination keeps both clients and engineers focused on the same outcome—combining requirement analysis, proactive follow-up, time management, and collaborative problem-solving without overstepping engineering ownership.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {COLLABORATION_PIPELINE.map((node, idx) => (
              <div
                key={node.stage}
                className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F3F5F9]/80 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-semibold text-[#2563EB]">
                      {node.stage}
                    </span>
                    {idx < COLLABORATION_PIPELINE.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-slate-400 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-sm font-bold text-[#0B1220]">
                    {node.label}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
