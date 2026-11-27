import {useState, type FormEvent} from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {NAV_LINKS, PROFILE_CONFIG} from '../data/portfolioData';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface SubmissionStatus {
  type: 'idle' | 'submitting' | 'success' | 'error';
  message?: string;
  mode?: 'email_and_saved' | 'saved_on_server';
}

export function ContactAndFooter() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<SubmissionStatus>({type: 'idle'});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (form.fullName.trim().length < 2) {
      setStatus({type: 'error', message: 'Please enter your full name.'});
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setStatus({type: 'error', message: 'Please enter a valid email address.'});
      return;
    }
    if (form.subject.trim().length < 3) {
      setStatus({type: 'error', message: 'Please provide a brief subject.'});
      return;
    }
    if (form.message.trim().length < 10) {
      setStatus({
        type: 'error',
        message: 'Please include at least 10 characters in your message.',
      });
      return;
    }

    setStatus({type: 'submitting'});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus({
          type: 'error',
          message:
            data?.error ||
            'Unable to submit your inquiry right now. Please reach out directly via email.',
        });
        return;
      }

      setStatus({
        type: 'success',
        mode: data.mode,
        message: data.message,
      });
      setForm({fullName: '', email: '', subject: '', message: ''});
    } catch {
      setStatus({
        type: 'error',
        message:
          'Network error while submitting your inquiry. Please email smjamil111@gmail.com directly.',
      });
    }
  };

  const mailtoDraftHref = `mailto:${PROFILE_CONFIG.email}?subject=${encodeURIComponent(
    form.subject || 'Project or Career Opportunity Inquiry',
  )}`;

  return (
    <div className="bg-[#0B1220] text-white">
      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Direct Contact Column */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#60A5FA]">Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Have an Opportunity or Project in Mind?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Available for Key Account Management, IT Sales &amp; Business Development roles, international client partnerships, and digital project coordination inquiries.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-8">
                <a
                  href={`mailto:${PROFILE_CONFIG.email}`}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#111827] p-4 hover:border-[#60A5FA] transition-colors"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {PROFILE_CONFIG.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE_CONFIG.phone}`}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#111827] p-4 hover:border-[#60A5FA] transition-colors"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="font-mono-tabular text-sm font-semibold text-white">
                      {PROFILE_CONFIG.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#111827] p-4">
                  <MapPin className="h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-semibold text-white">
                      {PROFILE_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={PROFILE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Linkedin className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE_CONFIG.cvPreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View CV</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE_CONFIG.cvDownloadUrl}
                  download="Resume_of_Sharif_Al_Mahmud.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="rounded-2xl border border-white/10 bg-[#111827] p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-white">
                Send a Direct Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Share details about your role, partnership, or digital project scope.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({...form, fullName: e.target.value})}
                      placeholder="Your full name"
                      className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#60A5FA] focus:outline-none focus:ring-1 focus:ring-[#60A5FA]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({...form, email: e.target.value})}
                      placeholder="name@company.com"
                      className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#60A5FA] focus:outline-none focus:ring-1 focus:ring-[#60A5FA]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({...form, subject: e.target.value})}
                    placeholder="Key Account Management Role / Web Project Consultation"
                    className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#60A5FA] focus:outline-none focus:ring-1 focus:ring-[#60A5FA]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({...form, message: e.target.value})}
                    placeholder="Tell me about your business goals, timeline, or opportunity..."
                    className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#60A5FA] focus:outline-none focus:ring-1 focus:ring-[#60A5FA]"
                  />
                </div>

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-500/40 bg-red-950/50 p-3.5 text-sm text-red-200"
                  >
                    {status.message}
                  </div>
                )}

                {status.type === 'success' && (
                  <div
                    role="status"
                    className="rounded-lg border border-emerald-500/40 bg-emerald-950/40 p-4 text-sm text-emerald-100"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium">{status.message}</p>
                        {status.mode === 'saved_on_server' && (
                          <a
                            href={mailtoDraftHref}
                            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA] underline hover:text-white"
                          >
                            <span>Also open in your email client</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status.type === 'submitting'}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                    </span>
                  </button>

                  <a
                    href={mailtoDraftHref}
                    className="text-xs font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline"
                  >
                    Let&apos;s Connect via Email Client
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#0B1220] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-md">
              <p className="font-display text-lg font-bold text-white">
                {PROFILE_CONFIG.name}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Key Account Management · IT Sales · Business Development · Digital Solutions
              </p>
              <p className="mt-4 text-sm font-medium text-[#60A5FA]">
                Building Relationships. Creating Value. Driving Growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {PROFILE_CONFIG.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PROFILE_CONFIG.email}`}
                className="hover:text-white transition-colors"
              >
                {PROFILE_CONFIG.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${PROFILE_CONFIG.phone}`}
                className="font-mono-tabular hover:text-white transition-colors"
              >
                {PROFILE_CONFIG.phone}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
