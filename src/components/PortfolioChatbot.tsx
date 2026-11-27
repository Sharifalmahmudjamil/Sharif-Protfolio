import {useEffect, useRef, useState, type FormEvent} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {PROFILE_CONFIG} from '../data/portfolioData';

const ASSISTANT_AVATAR_URL =
  '/assets/aistudio/WhatsApp_Image_2026-11-27_at_5.07.32_PM_ff764225.jpeg';

const TOPICS: Record<string, string> = {
  'Website / CMS':
    'I convert client goals into clear technical requirements and coordinate WordPress, Shopify, Wix, Squarespace, and custom web builds from kickoff to live launch. You can preview live client sites in the Projects section.',
  'Shopify / E-Commerce':
    'I help DTC and retail brands scope high-converting Shopify, Wix, and Squarespace storefronts—aligning merchandising structure, budget, and delivery milestones.',
  'Custom Web App':
    'With a BSc in Computer Science & Engineering, I scope React, Node.js, and full-stack web applications cleanly so engineering teams deliver on schedule.',
  'Mobile App Solutions':
    'I coordinate mobile application projects (such as iOS and Android fitness tracking apps) from initial discovery and feature scoping through release.',
  'IT Sales & Key Accounts':
    'Currently Executive of Sales at SM Technology with 2+ years of experience, $120K+ in total sales generated, and 400+ projects coordinated across the USA, UK, Canada, and Australia.',
  'Hire / Collaborate':
    'Looking for a Key Account Manager, Executive of Sales, or international business development partner? Share your details below to connect directly.',
};

interface PreparedMessagePayload {
  text: string;
}

interface ChatEntry {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  followUp?: string;
  prepared?: PreparedMessagePayload;
}

export function PortfolioChatbot() {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [showTopics, setShowTopics] = useState(true);
  const [entries, setEntries] = useState<ChatEntry[]>([]);
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerIdsRef = useRef<number[]>([]);

  const scheduleTimer = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timerIdsRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      timerIdsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, showTopics, open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleOpen = () => {
    setOpen(true);
    if (!started) {
      setStarted(true);
      setShowTopics(true);
      setEntries([
        {
          id: 'greet',
          sender: 'bot',
          text: 'Hi! I’m Sharif’s assistant. What can I help you with?',
        },
      ]);
    }
    scheduleTimer(() => inputRef.current?.focus(), 100);
  };

  const handleReset = () => {
    setSelectedTopic('');
    setShowTopics(true);
    setInput('');
    setCopiedId(null);
    setEntries([
      {
        id: `greet_${Date.now()}`,
        sender: 'bot',
        text: 'Hi! I’m Sharif’s assistant. What can I help you with?',
      },
    ]);
    scheduleTimer(() => inputRef.current?.focus(), 60);
  };

  const handleTopicSelect = (topicKey: string) => {
    const replyText = TOPICS[topicKey];
    if (!replyText) return;

    setSelectedTopic(topicKey);
    setShowTopics(false);
    setEntries((prev) => [
      ...prev,
      {id: `u_${Date.now()}`, sender: 'user', text: topicKey},
    ]);

    scheduleTimer(() => {
      setEntries((prev) => [
        ...prev,
        {
          id: `b_${Date.now()}`,
          sender: 'bot',
          text: replyText,
          followUp: 'Type your message below and I’ll prepare it for LinkedIn.',
        },
      ]);
      inputRef.current?.focus();
    }, 300);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      scheduleTimer(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2400);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    setInput('');
    setShowTopics(false);

    const preparedText = `Hi Sharif, I found your portfolio${
      selectedTopic ? ` and I’m interested in ${selectedTopic}` : ''
    }. ${trimmed}`;

    setEntries((prev) => [
      ...prev,
      {id: `u_${Date.now()}`, sender: 'user', text: trimmed},
    ]);

    try {
      if (navigator.clipboard) {
        void navigator.clipboard.writeText(preparedText).catch(() => {});
      }
    } catch {
      // Clipboard write optional
    }

    scheduleTimer(() => {
      const replyId = `b_${Date.now()}`;
      setEntries((prev) => [
        ...prev,
        {
          id: replyId,
          sender: 'bot',
          text: 'Thanks! Here’s your message, ready for LinkedIn:',
          followUp: 'Open Sharif’s LinkedIn, press Message and paste it.',
          prepared: {text: preparedText},
        },
      ]);
    }, 350);
  };

  return (
    <div className="fixed right-4 bottom-4 z-[65] sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Chat with Sharif’s assistant"
            initial={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, scale: 0.72, y: 12}
            }
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, scale: 0.8, y: 10}
            }
            transition={{type: 'spring', stiffness: 320, damping: 26}}
            className="mb-3 flex h-[min(520px,calc(100svh-120px))] w-[min(360px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111827] text-white shadow-2xl"
          >
            {/* Header with Sharif's portrait avatar */}
            <header className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-[#2563EB]/25 via-[#0B1220] to-[#0B1220] px-4 py-3.5">
              <img
                src={ASSISTANT_AVATAR_URL}
                alt="Sharif Al Mahmud"
                referrerPolicy="no-referrer"
                className="h-10 w-10 shrink-0 rounded-full border-2 border-[#60A5FA]/50 object-cover object-top bg-[#0B1220]"
              />
              <div className="min-w-0 flex-1">
                <h2 className="truncate font-display text-sm font-bold text-white">
                  Sharif’s assistant
                </h2>
                <p className="truncate text-xs text-slate-300">
                  Your message continues on LinkedIn
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Restart assistant conversation"
                  title="Restart conversation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-[#60A5FA] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Messages Thread */}
            <div
              ref={scrollRef}
              aria-live="polite"
              className="flex-1 space-y-2.5 overflow-y-auto px-4 py-4"
            >
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className={`flex ${
                    entry.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      entry.sender === 'user'
                        ? 'bg-[#2563EB] text-white'
                        : 'border border-white/10 bg-[#0B1220] text-slate-200'
                    }`}
                  >
                    <p>{entry.text}</p>

                    {entry.prepared && (
                      <blockquote className="mt-2.5 rounded-xl border border-[#60A5FA]/35 bg-[#111827] px-3 py-2 text-xs leading-relaxed text-slate-100">
                        {entry.prepared.text}
                      </blockquote>
                    )}

                    {entry.followUp && (
                      <p className="mt-2 text-xs text-slate-300">
                        {entry.followUp}
                      </p>
                    )}

                    {entry.prepared && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <a
                          href={PROFILE_CONFIG.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
                        >
                          <span>Open LinkedIn</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            void handleCopy(entry.id, entry.prepared!.text)
                          }
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:border-[#60A5FA] hover:text-white whitespace-nowrap"
                        >
                          {copiedId === entry.id ? (
                            <>
                              <Check className="h-3 w-3 text-[#60A5FA]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>Copy message</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Topic Chips */}
            {showTopics && (
              <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#0B1220]/70 px-4 py-3">
                {Object.keys(TOPICS).map((topicKey) => (
                  <button
                    key={topicKey}
                    type="button"
                    onClick={() => handleTopicSelect(topicKey)}
                    className="rounded-lg border border-white/15 bg-[#111827] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#60A5FA] hover:bg-[#2563EB]/20 hover:text-white whitespace-nowrap"
                  >
                    {topicKey}
                  </button>
                ))}
              </div>
            )}

            {/* Message Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#0B1220] p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message…"
                autoComplete="off"
                maxLength={500}
                aria-label="Your message"
                className="min-h-[40px] flex-1 rounded-lg border border-white/15 bg-[#111827] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#60A5FA] focus:outline-none focus:ring-1 focus:ring-[#60A5FA]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : handleOpen())}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Chat with me'}
        className="ml-auto inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#60A5FA]/40 bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-xl transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
      >
        {open ? (
          <>
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Close chat</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat with me</span>
          </>
        )}
      </button>
    </div>
  );
}
