import {useState} from 'react';
import {Globe2, MapPin} from 'lucide-react';
import {CLIENT_MARKETS} from '../data/portfolioData';

const DHAKA_COORDS = {x: 718, y: 214};

export function GlobalClientsSection() {
  const [selectedId, setSelectedId] = useState<string>(CLIENT_MARKETS[0].id);
  const activeMarket =
    CLIENT_MARKETS.find((market) => market.id === selectedId) ?? CLIENT_MARKETS[0];

  return (
    <section id="global-clients" className="bg-white py-20 text-slate-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#2563EB]">
              Global Client Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl text-balance">
              Connecting Businesses Across Borders.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Working remotely from Dhaka, Bangladesh, I communicate directly with founders, agencies, and business stakeholders across the United States, United Kingdom, Canada, and Australia—aligning requirements, pricing, and delivery across time zones.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500 whitespace-nowrap">
            Remote International Account Coordination · Dhaka, Bangladesh
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive World Map Canvas */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#0B1220] p-5 text-white lg:col-span-7">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Globe2 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Interactive Client Market Map (Select a market to inspect)</span>
              </div>
              <span className="font-mono-tabular text-xs text-[#60A5FA]">
                4 Core Markets
              </span>
            </div>

            <div className="my-4 overflow-hidden rounded-xl bg-[#111827] p-3">
              <svg
                viewBox="0 0 960 440"
                role="img"
                aria-label="World map showing Dhaka coordination hub connected to United States, Canada, United Kingdom, and Australia"
                className="h-auto w-full"
              >
                {/* Subtle Latitude / Longitude Grid */}
                <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
                  <line x1="0" y1="110" x2="960" y2="110" />
                  <line x1="0" y1="220" x2="960" y2="220" />
                  <line x1="0" y1="330" x2="960" y2="330" />
                  <line x1="240" y1="0" x2="240" y2="440" />
                  <line x1="480" y1="0" x2="480" y2="440" />
                  <line x1="720" y1="0" x2="720" y2="440" />
                </g>

                {/* Simplified Continental Silhouettes */}
                <g fill="#1E293B" stroke="rgba(148,163,184,0.22)" strokeWidth="1">
                  {/* North America */}
                  <path d="M95,70 L285,58 L322,108 L292,155 L260,192 L212,218 L175,205 L148,175 L108,132 Z" />
                  {/* South America */}
                  <path d="M242,232 L308,242 L338,292 L302,375 L268,402 L248,345 L234,275 Z" />
                  {/* Europe */}
                  <path d="M438,76 L548,70 L562,126 L526,158 L452,156 L432,124 Z" />
                  {/* Africa */}
                  <path d="M446,174 L548,176 L588,236 L552,348 L496,356 L462,282 L434,218 Z" />
                  {/* Asia */}
                  <path d="M558,68 L792,72 L846,136 L798,214 L735,232 L680,214 L615,198 L566,154 Z" />
                  {/* Australia */}
                  <path d="M758,302 L862,298 L882,356 L834,386 L764,370 Z" />
                </g>

                {/* Connection Arcs from Dhaka */}
                {CLIENT_MARKETS.map((market) => {
                  const isActive = market.id === activeMarket.id;
                  const midX = (DHAKA_COORDS.x + market.mapX) / 2;
                  const midY = Math.min(DHAKA_COORDS.y, market.mapY) - 48;
                  const pathD = `M ${DHAKA_COORDS.x} ${DHAKA_COORDS.y} Q ${midX} ${midY} ${market.mapX} ${market.mapY}`;

                  return (
                    <path
                      key={`arc-${market.id}`}
                      d={pathD}
                      fill="none"
                      stroke={isActive ? '#60A5FA' : 'rgba(96, 165, 250, 0.28)'}
                      strokeWidth={isActive ? 2.4 : 1.3}
                      strokeDasharray={isActive ? undefined : '4 4'}
                    />
                  );
                })}

                {/* Dhaka Hub Marker */}
                <g>
                  <circle cx={DHAKA_COORDS.x} cy={DHAKA_COORDS.y} r="7" fill="#FFFFFF" />
                  <circle cx={DHAKA_COORDS.x} cy={DHAKA_COORDS.y} r="3.5" fill="#2563EB" />
                  <text
                    x={DHAKA_COORDS.x + 12}
                    y={DHAKA_COORDS.y + 4}
                    fill="#E2E8F0"
                    fontSize="11"
                    fontWeight="600"
                  >
                    Dhaka Hub
                  </text>
                </g>

                {/* Market Interactive Nodes */}
                {CLIENT_MARKETS.map((market) => {
                  const isActive = market.id === activeMarket.id;
                  return (
                    <g
                      key={market.id}
                      onClick={() => setSelectedId(market.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${market.country}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(market.id);
                        }
                      }}
                    >
                      <circle
                        cx={market.mapX}
                        cy={market.mapY}
                        r={isActive ? 14 : 10}
                        fill={isActive ? 'rgba(37,99,235,0.35)' : 'rgba(96,165,250,0.18)'}
                      />
                      <circle
                        cx={market.mapX}
                        cy={market.mapY}
                        r={isActive ? 6.5 : 5}
                        fill={isActive ? '#60A5FA' : '#94A3B8'}
                        stroke="#0B1220"
                        strokeWidth="1.5"
                      />
                      <text
                        x={market.mapX}
                        y={market.mapY - 14}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#CBD5E1'}
                        fontSize="11"
                        fontWeight={isActive ? '700' : '500'}
                      >
                        {market.country}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CLIENT_MARKETS.map((market) => {
                const isActive = market.id === activeMarket.id;
                return (
                  <button
                    key={market.id}
                    type="button"
                    onClick={() => setSelectedId(market.id)}
                    className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-[#60A5FA] bg-[#2563EB]/20 text-white'
                        : 'border-white/10 bg-[#111827] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <span className="block font-semibold truncate">{market.country}</span>
                    <span className="block text-[11px] text-slate-400 truncate">
                      {market.regionLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Market Detail Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F3F5F9] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#2563EB]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{activeMarket.regionLabel}</span>
                </div>
                <span className="font-mono-tabular text-xs text-slate-500">
                  {activeMarket.timezoneWindow}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#0B1220]">
                {activeMarket.country}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#2563EB]">
                {activeMarket.engagementFocus}
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {activeMarket.summary}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5">
                {activeMarket.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-[#0B1220]">
                Cross-Border Operational Capabilities
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                International client communication · Business requirement gathering · Project proposals · Price negotiation · Cross-functional collaboration · Progress updates · Customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
