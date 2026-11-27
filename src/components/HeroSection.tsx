import {
  useEffect,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {HERO_CONTENT, PROFILE_CONFIG, WORKING_PROCESS} from '../data/portfolioData';

const FIXED_HERO_PORTRAIT = '/assets/aistudio/WhatsApp_Image_2026-09-18_at_4.58.32_AM_019ad27e.jpeg';

interface HexSegmentGeometry {
  index: number;
  step: string;
  title: string;
  summary: string;
  topPoints: string;
  bevelPoints: string;
  labelX: number;
  labelY: number;
  shiftX: number;
  shiftY: number;
}

const CX = 280;
const CY = 256;
const INNER_R = 142;
const OUTER_R = 232;
const BEVEL_OFFSET_Y = 10;
const GAP_DEG = 3.2;

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function buildSegments(): HexSegmentGeometry[] {
  return WORKING_PROCESS.slice(0, 6).map((item, idx) => {
    const centerDeg = -90 + idx * 60;
    const startDeg = centerDeg - (30 - GAP_DEG);
    const endDeg = centerDeg + (30 - GAP_DEG);

    const i1 = polarToCartesian(CX, CY, INNER_R, startDeg);
    const i2 = polarToCartesian(CX, CY, INNER_R, endDeg);
    const o2 = polarToCartesian(CX, CY, OUTER_R, endDeg);
    const o1 = polarToCartesian(CX, CY, OUTER_R, startDeg);

    const topPoints = `${i1.x.toFixed(1)},${i1.y.toFixed(1)} ${o1.x.toFixed(1)},${o1.y.toFixed(1)} ${o2.x.toFixed(1)},${o2.y.toFixed(1)} ${i2.x.toFixed(1)},${i2.y.toFixed(1)}`;
    const bevelPoints = `${i1.x.toFixed(1)},${(i1.y + BEVEL_OFFSET_Y).toFixed(1)} ${o1.x.toFixed(1)},${(o1.y + BEVEL_OFFSET_Y).toFixed(1)} ${o2.x.toFixed(1)},${(o2.y + BEVEL_OFFSET_Y).toFixed(1)} ${i2.x.toFixed(1)},${(i2.y + BEVEL_OFFSET_Y).toFixed(1)}`;

    const mid = polarToCartesian(CX, CY, INNER_R + (OUTER_R - INNER_R) * 0.56, centerDeg);
    const shift = polarToCartesian(0, 0, 8, centerDeg);

    return {
      index: idx,
      step: item.step,
      title: item.title,
      summary: item.summary,
      topPoints,
      bevelPoints,
      labelX: mid.x,
      labelY: mid.y,
      shiftX: shift.x,
      shiftY: shift.y,
    };
  });
}

const HEX_SEGMENTS = buildSegments();
const INNER_HEX_RADIUS = 132;
const INNER_HEX_POLYGON = (() => {
  const pts = Array.from({length: 6}, (_, i) => {
    const p = polarToCartesian(CX, CY, INNER_HEX_RADIUS, -120 + i * 60);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  });
  return pts.join(' ');
})();

const HEADLINE_LINES = [
  'Building Relationships.',
  'Driving Growth.',
  'Delivering Digital Solutions.',
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const [replayKey, setReplayKey] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [tilt, setTilt] = useState({rotateX: 10, rotateY: -8});

  useEffect(() => {
    if (prefersReducedMotion || !isAutoPlaying || isHovering) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HEX_SEGMENTS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovering, prefersReducedMotion]);

  const showImage = !imageError;
  const activeSegment = HEX_SEGMENTS[activeIndex] ?? HEX_SEGMENTS[0];

  const handlePointerMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: 10 - normY * 9,
      rotateY: -8 + normX * 11,
    });
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
    setTilt({rotateX: 10, rotateY: -8});
  };

  const handleReplayIntro = () => {
    setActiveIndex(0);
    setReplayKey((prev) => prev + 1);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B1220] text-white"
    >
      {/* Architectural Geometric Opening Backdrop Lines (Segment Six inspired) */}
      <svg
        key={`lines-${replayKey}`}
        aria-hidden="true"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <motion.line
          x1="780"
          y1="0"
          x2="510"
          y2="820"
          stroke="#60A5FA"
          strokeOpacity="0.16"
          strokeWidth="1"
          initial={prefersReducedMotion ? false : {pathLength: 0, opacity: 0}}
          animate={{pathLength: 1, opacity: 1}}
          transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
        />
        <motion.line
          x1="0"
          y1="440"
          x2="1440"
          y2="760"
          stroke="#60A5FA"
          strokeOpacity="0.12"
          strokeWidth="1"
          initial={prefersReducedMotion ? false : {pathLength: 0, opacity: 0}}
          animate={{pathLength: 1, opacity: 1}}
          transition={{duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
        />
        <motion.circle
          cx="734"
          cy="140"
          r="3.5"
          fill="#60A5FA"
          initial={prefersReducedMotion ? false : {scale: 0, opacity: 0}}
          animate={{scale: 1, opacity: 0.8}}
          transition={{duration: 0.35, delay: 0.45}}
        />
      </svg>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-between px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12 lg:pb-14">
        {/* Top Editorial Meta Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <p className="text-xs font-medium tracking-wide text-slate-300">
            <span className="text-[#60A5FA] font-semibold">{PROFILE_CONFIG.name}</span>
            <span className="mx-2 text-slate-500" aria-hidden="true">
              ·
            </span>
            <span>{PROFILE_CONFIG.location}</span>
          </p>

          <div className="flex items-center gap-3">
            <span className="font-mono-tabular text-xs text-slate-400">
              Six Perspectives · {activeSegment.step} / 06
            </span>
            <button
              type="button"
              onClick={handleReplayIntro}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1 text-xs font-medium text-slate-300 hover:border-[#60A5FA] hover:text-white transition-colors whitespace-nowrap"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Replay Opening</span>
            </button>
          </div>
        </div>

        {/* Main Split Opening Stage */}
        <div
          key={`stage-${replayKey}`}
          className="my-auto grid grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10"
        >
          {/* Left Column: Masked Editorial Headline & Intro */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.p
              initial={prefersReducedMotion ? false : {opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="text-sm font-medium text-[#60A5FA]"
            >
              {PROFILE_CONFIG.designation}
            </motion.p>

            {/* Line-by-line Masked Editorial Reveal */}
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08] text-balance">
              {HEADLINE_LINES.map((line, index) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={prefersReducedMotion ? false : {y: '105%', opacity: 0}}
                    animate={{y: '0%', opacity: 1}}
                    transition={{
                      duration: 0.6,
                      delay: 0.14 + index * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 space-y-3.5 max-w-xl text-base leading-relaxed text-slate-300"
            >
              <p>
                I am{' '}
                <span className="font-display text-2xl font-extrabold tracking-tight text-white underline decoration-[#2563EB] decoration-2 underline-offset-4 sm:text-[1.75rem]">
                  Sharif Al Mahmud
                </span>
                , a Computer Science &amp; Engineering graduate and IT Sales professional with 2+ years of experience in international client management, business development, marketplace operations, and digital project coordination.
              </p>
              {HERO_CONTENT.paragraphs.slice(1).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.52, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#case-studies"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_CONFIG.cvPreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#60A5FA] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <FileText className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>View CV</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_CONFIG.cvDownloadUrl}
                download="Resume_of_Sharif_Al_Mahmud.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-[#60A5FA] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <Download className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Download PDF</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-4 py-2.5 text-sm font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Origami / Geometric Unfolding 6-Perspective Centerpiece */}
          <div
            className="flex flex-col items-center lg:col-span-6"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={handlePointerLeave}
            onMouseMove={handlePointerMove}
          >
            <div className="relative w-full max-w-[540px] [perspective:1200px]">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : {opacity: 0, scale: 0.84, rotateX: 28, rotateY: -22}
                }
                animate={
                  prefersReducedMotion
                    ? {opacity: 1, scale: 1}
                    : {
                        opacity: 1,
                        scale: 1,
                        rotateX: tilt.rotateX,
                        rotateY: tilt.rotateY,
                        y: [0, -5, 0],
                      }
                }
                transition={{
                  opacity: {duration: 0.5, ease: [0.16, 1, 0.3, 1]},
                  scale: {duration: 0.7, ease: [0.16, 1, 0.3, 1]},
                  rotateX: {type: 'spring', stiffness: 150, damping: 20},
                  rotateY: {type: 'spring', stiffness: 150, damping: 20},
                  y: {duration: 5.5, repeat: Infinity, ease: 'easeInOut'},
                }}
                className="relative w-full [transform-style:preserve-3d]"
              >
                <svg
                  viewBox="0 0 560 515"
                  role="img"
                  aria-label="Unfolding six-perspective geometric ring framing Sharif Al Mahmud Jamil"
                  className="h-auto w-full overflow-visible select-none"
                >
                  <defs>
                    <linearGradient id="heroHexIdle" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6B93F4" />
                      <stop offset="100%" stopColor="#4672DC" />
                    </linearGradient>
                    <linearGradient id="heroHexActive" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60A5FA" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                    <filter id="heroHexGlow" x="-25%" y="-25%" width="150%" height="150%">
                      <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#60A5FA" floodOpacity="0.6" />
                    </filter>
                    <clipPath id="heroCenterHexClip">
                      <polygon points={INNER_HEX_POLYGON} />
                    </clipPath>
                  </defs>

                  {/* 6 Origami-Style Unfolding Segments */}
                  {HEX_SEGMENTS.map((seg, idx) => {
                    const isActive = seg.index === activeIndex;
                    return (
                      <motion.g
                        key={seg.step}
                        role="button"
                        tabIndex={0}
                        aria-label={`Perspective ${seg.step}: ${seg.title}`}
                        onClick={() => {
                          setActiveIndex(seg.index);
                          setIsAutoPlaying(false);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveIndex(seg.index);
                            setIsAutoPlaying(false);
                          }
                        }}
                        initial={
                          prefersReducedMotion
                            ? false
                            : {opacity: 0, scale: 0.72, x: -seg.shiftX * 3, y: -seg.shiftY * 3}
                        }
                        animate={
                          prefersReducedMotion
                            ? {opacity: 1}
                            : {
                                opacity: 1,
                                scale: 1,
                                x: isActive ? seg.shiftX : 0,
                                y: isActive ? seg.shiftY : 0,
                              }
                        }
                        transition={{
                          opacity: {duration: 0.45, delay: 0.12 + idx * 0.065},
                          scale: {duration: 0.55, delay: 0.12 + idx * 0.065, ease: [0.16, 1, 0.3, 1]},
                          x: {duration: 0.25, ease: [0.16, 1, 0.3, 1]},
                          y: {duration: 0.25, ease: [0.16, 1, 0.3, 1]},
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <polygon
                          points={seg.bevelPoints}
                          fill={isActive ? '#1D4ED8' : '#1E3A8A'}
                          opacity={0.95}
                        />
                        <polygon
                          points={seg.topPoints}
                          fill={isActive ? 'url(#heroHexActive)' : 'url(#heroHexIdle)'}
                          stroke={isActive ? '#BAE6FD' : 'rgba(255,255,255,0.22)'}
                          strokeWidth={isActive ? 1.6 : 0.9}
                          filter={isActive ? 'url(#heroHexGlow)' : undefined}
                        />
                        <text
                          x={seg.labelX}
                          y={seg.labelY + 6}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="17"
                          fontWeight="700"
                          style={{fontFamily: 'var(--font-mono)'}}
                        >
                          {seg.step}
                        </text>
                      </motion.g>
                    );
                  })}

                  {/* Central Portrait Hexagon */}
                  <polygon
                    points={INNER_HEX_POLYGON}
                    fill="#0F1E33"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.8"
                  />

                  {showImage ? (
                    <image
                      href={FIXED_HERO_PORTRAIT}
                      x={CX - 144}
                      y={CY - 134}
                      width="288"
                      height="288"
                      preserveAspectRatio="xMidYMin slice"
                      clipPath="url(#heroCenterHexClip)"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <g clipPath="url(#heroCenterHexClip)">
                      <rect x={CX - 140} y={CY - 140} width="280" height="280" fill="#1E293B" />
                      <text
                        x={CX}
                        y={CY + 8}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="36"
                        fontWeight="700"
                        style={{fontFamily: 'var(--font-display)'}}
                      >
                        SMJ
                      </text>
                    </g>
                  )}
                </svg>

                {/* Floating Active Perspective Label */}
                <div className="pointer-events-none absolute inset-x-0 bottom-[26%] flex justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSegment.step}
                      initial={prefersReducedMotion ? false : {opacity: 0, y: 6}}
                      animate={{opacity: 1, y: 0}}
                      exit={prefersReducedMotion ? undefined : {opacity: 0, y: -6}}
                      transition={{duration: 0.2}}
                      className="rounded-full border border-[#60A5FA]/55 bg-[#0B1220]/90 px-4 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-sm"
                    >
                      <span className="font-mono-tabular text-[#60A5FA]">
                        {activeSegment.step}
                      </span>
                      <span className="mx-1.5 text-slate-400" aria-hidden="true">
                        ·
                      </span>
                      <span>{activeSegment.title}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Compact Interactive Controls Below Ring */}
              <div className="mt-1 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111827]/90 px-4 py-2.5">
                <p className="text-xs text-slate-300 truncate max-w-[260px] sm:max-w-[320px]">
                  <span className="font-semibold text-[#60A5FA]">
                    {activeSegment.step}. {activeSegment.title}:
                  </span>{' '}
                  {activeSegment.summary}
                </p>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsAutoPlaying((prev) => !prev)}
                    aria-label={isAutoPlaying ? 'Pause perspective cycle' : 'Play perspective cycle'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-300 hover:border-[#60A5FA] hover:text-white transition-colors"
                  >
                    {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Hero Achievement Highlights Row + Scroll Cue */}
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.55, delay: 0.62, ease: [0.16, 1, 0.3, 1]}}
          className="border-t border-white/10 pt-8"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {HERO_CONTENT.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-[#111827] p-5 sm:p-6"
              >
                <p className="font-mono-tabular text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-display text-base font-semibold text-[#60A5FA]">
                  {stat.label}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  {stat.context}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
            >
              <span>Scroll to explore portfolio</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
