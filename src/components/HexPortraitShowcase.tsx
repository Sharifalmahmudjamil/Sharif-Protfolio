import {
  useEffect,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Pause, Play} from 'lucide-react';
import {WORKING_PROCESS} from '../data/portfolioData';

const FIXED_HEX_PORTRAIT = '/assets/aistudio/WhatsApp_Image_2026-09-18_at_4.58.32_AM_019ad27e.jpeg';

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

    // Position segment number slightly toward outer half so bottom badge never overlaps "04"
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

export function HexPortraitShowcase() {
  const prefersReducedMotion = useReducedMotion();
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

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1220] p-4 sm:p-6 text-white"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handlePointerLeave}
      onMouseMove={handlePointerMove}
    >
      {/* Subtle architectural tangent lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 520"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
      >
        <line x1="172" y1="505" x2="325" y2="24" stroke="#60A5FA" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="0" y1="295" x2="520" y2="515" stroke="#60A5FA" strokeOpacity="0.18" strokeWidth="1" />
        <circle cx="325" cy="24" r="3" fill="#60A5FA" fillOpacity="0.7" />
      </svg>

      {/* Top Editorial Header */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <p className="text-xs font-medium text-slate-300">
          <span className="font-semibold text-[#60A5FA]">Sharif Al Mahmud</span>
          <span className="mx-2 text-slate-500" aria-hidden="true">
            ·
          </span>
          <span>6-Stage Process Showcase</span>
        </p>

        <div className="flex items-center gap-2">
          <span className="font-mono-tabular text-xs font-semibold text-[#60A5FA]">
            {activeSegment.step} / 06
          </span>
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? 'Pause process cycle' : 'Play process cycle'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:border-[#60A5FA] hover:text-white transition-colors"
          >
            {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Expanded 3D Tilted Hexagonal Assembly */}
      <div className="relative z-10 my-2 flex items-center justify-center [perspective:1200px]">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                  y: [0, -5, 0],
                }
          }
          transition={{
            rotateX: {type: 'spring', stiffness: 160, damping: 20},
            rotateY: {type: 'spring', stiffness: 160, damping: 20},
            y: {duration: 5.5, repeat: Infinity, ease: 'easeInOut'},
          }}
          className="relative w-full [transform-style:preserve-3d]"
        >
          <svg
            viewBox="0 0 560 515"
            role="img"
            aria-label="Interactive six-stage hexagonal workflow surrounding Sharif Al Mahmud Jamil's portrait"
            className="h-auto w-full overflow-visible select-none"
          >
            <defs>
              <linearGradient id="hexSegIdle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6B93F4" />
                <stop offset="100%" stopColor="#4672DC" />
              </linearGradient>
              <linearGradient id="hexSegActive" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
              <filter id="hexActiveGlow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="0" stdDeviation="9" floodColor="#60A5FA" floodOpacity="0.58" />
              </filter>
              <clipPath id="centerHexClip">
                <polygon points={INNER_HEX_POLYGON} />
              </clipPath>
            </defs>

            {/* 6 Bevelled Trapezoidal Segments */}
            {HEX_SEGMENTS.map((seg) => {
              const isActive = seg.index === activeIndex;
              return (
                <motion.g
                  key={seg.step}
                  role="button"
                  tabIndex={0}
                  aria-label={`Stage ${seg.step}: ${seg.title}`}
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
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          x: isActive ? seg.shiftX : 0,
                          y: isActive ? seg.shiftY : 0,
                        }
                  }
                  transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* 3D Extruded Bevel Base */}
                  <polygon
                    points={seg.bevelPoints}
                    fill={isActive ? '#1D4ED8' : '#1E3A8A'}
                    opacity={0.95}
                  />
                  {/* Top Segment Face */}
                  <polygon
                    points={seg.topPoints}
                    fill={isActive ? 'url(#hexSegActive)' : 'url(#hexSegIdle)'}
                    stroke={isActive ? '#BAE6FD' : 'rgba(255,255,255,0.22)'}
                    strokeWidth={isActive ? 1.5 : 0.9}
                    filter={isActive ? 'url(#hexActiveGlow)' : undefined}
                  />
                  {/* Segment Number */}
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

            {/* Central Large Hexagon Backdrop & Portrait */}
            <polygon
              points={INNER_HEX_POLYGON}
              fill="#0F1E33"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.8"
            />

            {showImage ? (
              <image
                href={FIXED_HEX_PORTRAIT}
                x={CX - 144}
                y={CY - 134}
                width="288"
                height="288"
                preserveAspectRatio="xMidYMin slice"
                clipPath="url(#centerHexClip)"
                onError={() => setImageError(true)}
              />
            ) : (
              <g clipPath="url(#centerHexClip)">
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

          {/* Floating Stage Label positioned cleanly at lower boundary of inner hexagon */}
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
      </div>

      {/* Active Stage Insight Line */}
      <div className="relative z-10 rounded-xl border border-white/10 bg-[#111827] px-4 py-3">
        <p className="text-xs font-semibold text-[#60A5FA]">
          Stage {activeSegment.step} — {activeSegment.title}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          {activeSegment.summary}
        </p>
      </div>
    </div>
  );
}
