import {useCallback, useEffect, useRef, useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  LayoutGrid,
  X,
} from 'lucide-react';
import {
  PROJECTS_DATA,
  type ManagedSubcategory,
  type ProjectItem,
} from '../data/portfolioData';

type CategoryFilter = 'featured' | 'all' | 'hands-on' | ManagedSubcategory;

interface CategoryGroupMeta {
  id: 'hands-on' | ManagedSubcategory;
  title: string;
  subtitle: string;
}

const CATEGORY_GROUPS: CategoryGroupMeta[] = [
  {
    id: 'hands-on',
    title: 'Hands-On Development Projects',
    subtitle: 'Direct frontend UI & full-stack web application implementation.',
  },
  {
    id: 'shopify',
    title: 'Shopify E-Commerce Websites',
    subtitle: 'Client orders converted, scoped, and coordinated through live storefront launch.',
  },
  {
    id: 'wordpress',
    title: 'WordPress Business Websites',
    subtitle: 'International hospitality, local service, and corporate B2B sites managed end-to-end.',
  },
  {
    id: 'wix',
    title: 'Wix Websites',
    subtitle: 'Creative portfolios, retail apparel, and online membership storefronts converted and delivered.',
  },
  {
    id: 'squarespace',
    title: 'Squarespace Websites',
    subtitle: 'Editorial studio showcases, coffee subscription commerce, and outdoor gear storefronts.',
  },
  {
    id: 'custom',
    title: 'Custom Web Applications',
    subtitle: 'Full-stack product scoping and technical delivery coordination.',
  },
  {
    id: 'fitness-app',
    title: 'Fitness Tracking App Samples',
    subtitle: 'Mobile product consultation, feature scoping, and delivery alignment.',
  },
];

function ProjectGridCard({
  project,
  onInspect,
}: {
  project: ProjectItem;
  onInspect: (item: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">
      <div>
        {project.imageUrl && !imgFailed ? (
          <div className="border-b border-white/10 bg-[#0B1220]">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0B1220] px-4 py-2 text-[11px] text-slate-400">
              <span className="truncate font-mono-tabular">
                {project.liveUrl
                  ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
                  : project.title}
              </span>
              {project.subcategoryLabel && (
                <span className="ml-2 shrink-0 font-medium text-[#60A5FA]">
                  {project.subcategoryLabel}
                </span>
              )}
            </div>
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B1220]">
              <img
                src={project.imageUrl}
                alt={project.imageAlt ?? project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0B1220]/70 px-6 py-4">
            <span className="text-xs font-medium text-[#60A5FA]">
              {project.subcategoryLabel ?? 'Digital Solution'}
            </span>
            <Layers className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </div>
        )}

        <div className="p-6">
          <p className="text-xs font-medium text-[#60A5FA]">{project.roleLabel}</p>
          <h4 className="mt-2 font-display text-lg font-bold text-white sm:text-xl">
            {project.title}
          </h4>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {project.summary}
          </p>

          {project.deliveryWorkflow && (
            <div className="mt-4 rounded-xl border border-white/10 bg-[#0B1220]/70 p-3.5">
              <p className="text-[11px] font-semibold text-slate-400">
                Conversion &amp; Delivery Flow
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {project.deliveryWorkflow}
              </p>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
            {project.technologies.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2.5">
                <span className="text-slate-300">{tech}</span>
                {idx < project.technologies.length - 1 && (
                  <span aria-hidden="true">·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#60A5FA] transition-colors hover:text-white whitespace-nowrap"
        >
          <span>Project Details</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#60A5FA] hover:bg-[#2563EB] whitespace-nowrap"
          >
            <span>Live Link</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

function getCircularOffset(index: number, activeIndex: number, length: number): number {
  if (length <= 1) return 0;
  let diff = index - activeIndex;
  const half = length / 2;
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<CategoryFilter>('featured');
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const dragStartX = useRef<number | null>(null);

  const handsOnProjects = PROJECTS_DATA.filter((p) => p.category === 'hands-on');
  const managedProjects = PROJECTS_DATA.filter((p) => p.category === 'managed');
  const featuredProjects = PROJECTS_DATA.filter((p) => p.featuredOnHome);

  const countBySubcategory = (sub: ManagedSubcategory) =>
    managedProjects.filter((p) => p.subcategory === sub).length;

  const filterTabs: {id: CategoryFilter; label: string}[] = [
    {id: 'featured', label: `Featured (${featuredProjects.length} Categories)`},
    {id: 'all', label: `All Categories (${PROJECTS_DATA.length})`},
    {id: 'hands-on', label: `Hands-On (${handsOnProjects.length})`},
    {id: 'shopify', label: `Shopify (${countBySubcategory('shopify')})`},
    {id: 'wordpress', label: `WordPress (${countBySubcategory('wordpress')})`},
    {id: 'wix', label: `Wix (${countBySubcategory('wix')})`},
    {id: 'squarespace', label: `Squarespace (${countBySubcategory('squarespace')})`},
    {id: 'custom', label: `Custom Web (${countBySubcategory('custom')})`},
    {id: 'fitness-app', label: `Fitness Apps (${countBySubcategory('fitness-app')})`},
  ];

  const carouselProjects: ProjectItem[] = (() => {
    if (filter === 'featured') return featuredProjects;
    if (filter === 'all') return PROJECTS_DATA;
    if (filter === 'hands-on') return handsOnProjects;
    return managedProjects.filter((p) => p.subcategory === filter);
  })();

  const safeIndex =
    carouselProjects.length > 0 ? activeIndex % carouselProjects.length : 0;
  const currentCarouselProject = carouselProjects[safeIndex] ?? carouselProjects[0];

  const handleSelectFilter = (nextFilter: CategoryFilter) => {
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  const rotatePrev = useCallback(() => {
    if (carouselProjects.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + carouselProjects.length) % carouselProjects.length);
  }, [carouselProjects.length]);

  const rotateNext = useCallback(() => {
    if (carouselProjects.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % carouselProjects.length);
  }, [carouselProjects.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      } else if (!activeProject && event.key === 'ArrowLeft') {
        const tag = (event.target as HTMLElement | null)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          rotatePrev();
        }
      } else if (!activeProject && event.key === 'ArrowRight') {
        const tag = (event.target as HTMLElement | null)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          rotateNext();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, rotateNext, rotatePrev]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = event.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        rotateNext();
      } else {
        rotatePrev();
      }
    }
  };

  const visibleGroups: {meta: CategoryGroupMeta; items: ProjectItem[]}[] =
    filter === 'featured'
      ? []
      : CATEGORY_GROUPS.filter((g) => filter === 'all' || g.id === filter)
          .map((meta) => ({
            meta,
            items:
              meta.id === 'hands-on'
                ? handsOnProjects
                : managedProjects.filter((p) => p.subcategory === meta.id),
          }))
          .filter((group) => group.items.length > 0);

  const formattedCounter = `${String(safeIndex + 1).padStart(2, '0')} / ${String(
    carouselProjects.length,
  ).padStart(2, '0')}`;

  return (
    <section id="projects" className="bg-[#0B1220] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#60A5FA]">
              Projects &amp; Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Selected Projects &amp; Digital Experience.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {filter === 'featured'
                ? 'Showing one representative project from each category in an interactive 3D showcase. Rotate around to preview live client builds, or select All Categories to explore every project.'
                : 'Showing hands-on development builds alongside commercial orders converted, scoped, and coordinated across Shopify, WordPress, Wix, Squarespace, Custom Web, and Mobile Apps.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {filter === 'featured' ? (
              <button
                type="button"
                onClick={() => handleSelectFilter('all')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                <span>All Categories ({PROJECTS_DATA.length})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSelectFilter('featured')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#60A5FA] hover:bg-white/10 whitespace-nowrap"
              >
                <span>Back to Featured Showcase</span>
              </button>
            )}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#111827] p-1.5"
        >
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => handleSelectFilter(tab.id)}
              className={`min-h-[38px] shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {carouselProjects.length > 0 && currentCarouselProject && (
          <div className="mt-8">
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              aria-roledescription="carousel"
              aria-label="Interactive 3D rotating project showcase"
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#060D18] px-4 py-10 select-none sm:px-8 sm:py-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.22)_0%,rgba(6,13,24,0)_68%)]"
              />

              <div className="relative z-10 mb-4 flex items-center justify-between text-xs text-slate-400">
                <span className="font-medium text-slate-300">
                  {filter === 'featured'
                    ? 'Curated 1-Per-Category 3D Showcase'
                    : `${
                        filterTabs.find((t) => t.id === filter)?.label ?? 'Category'
                      } 3D View`}
                </span>
                <span className="hidden sm:inline">
                  Drag, click any card, or use arrows to rotate
                </span>
              </div>

              <div className="relative mx-auto flex h-[360px] w-full items-center justify-center sm:h-[420px] [perspective:1300px]">
                <div className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]">
                  {carouselProjects.map((project, index) => {
                    const delta = getCircularOffset(
                      index,
                      safeIndex,
                      carouselProjects.length,
                    );
                    const absDelta = Math.abs(delta);
                    const isVisible = absDelta <= 3;
                    const isActive = delta === 0;

                    const translateX = delta * 215;
                    const translateZ = -absDelta * 135;
                    const rotateY = Math.max(-52, Math.min(52, -delta * 25));
                    const scale = isActive ? 1 : Math.max(0.68, 1 - absDelta * 0.13);
                    const opacity = !isVisible
                      ? 0
                      : isActive
                        ? 1
                        : absDelta === 1
                          ? 0.82
                          : absDelta === 2
                            ? 0.5
                            : 0.25;
                    const zIndex = 30 - absDelta * 5;
                    const imgBroken = Boolean(failedImages[project.id]);

                    return (
                      <motion.div
                        key={project.id}
                        initial={false}
                        animate={
                          shouldReduceMotion
                            ? {
                                x: translateX * 0.85,
                                scale,
                                opacity,
                              }
                            : {
                                x: translateX,
                                z: translateZ,
                                rotateY,
                                scale,
                                opacity,
                              }
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 220,
                          damping: 26,
                          mass: 0.9,
                        }}
                        style={{
                          zIndex,
                          pointerEvents: isVisible ? 'auto' : 'none',
                        }}
                        className="absolute w-[272px] sm:w-[330px]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isActive) {
                              setActiveProject(project);
                            } else {
                              setActiveIndex(index);
                            }
                          }}
                          aria-label={
                            isActive
                              ? `Open details for ${project.title}`
                              : `Focus ${project.title}`
                          }
                          className={`group flex w-full flex-col overflow-hidden rounded-2xl border text-left transition-colors ${
                            isActive
                              ? 'border-[#60A5FA]/80 bg-[#0F1B33] shadow-[0_0_45px_-10px_rgba(59,130,246,0.75)]'
                              : 'border-white/15 bg-[#0B1424]/95 hover:border-white/30'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#08101D]">
                            {project.imageUrl && !imgBroken ? (
                              <img
                                src={project.imageUrl}
                                alt={project.imageAlt ?? project.title}
                                referrerPolicy="no-referrer"
                                draggable={false}
                                onError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [project.id]: true,
                                  }))
                                }
                                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-slate-500">
                                <Layers className="h-8 w-8" aria-hidden="true" />
                              </div>
                            )}
                          </div>

                          <div className="p-4 sm:p-5">
                            <p className="text-[11px] font-semibold text-[#60A5FA]">
                              {project.subcategoryLabel ?? 'Digital Solution'}
                            </p>
                            <h3 className="mt-1 line-clamp-1 font-display text-base font-bold text-white sm:text-lg">
                              {project.title}
                            </h3>
                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
                              {project.summary}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-400">
                              {project.technologies.slice(0, 3).map((tech, idx) => (
                                <span
                                  key={tech}
                                  className="inline-flex items-center gap-2"
                                >
                                  <span>{tech}</span>
                                  {idx < Math.min(project.technologies.length, 3) - 1 && (
                                    <span aria-hidden="true">·</span>
                                  )}
                                </span>
                              ))}
                            </div>
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {carouselProjects.length > 1 && (
                <div className="relative z-20 mt-4 flex items-center justify-center gap-2">
                  {carouselProjects.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${project.title}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === safeIndex
                          ? 'w-7 bg-[#60A5FA]'
                          : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5 text-[#0B1220] sm:flex-row sm:items-center sm:p-6">
              <div className="min-w-0 flex-1">
                <p className="font-mono-tabular text-xs font-bold tracking-wider text-[#2563EB]">
                  {formattedCounter}
                </p>
                <h3 className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0B1220] sm:text-2xl">
                  {currentCarouselProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {currentCarouselProject.subcategoryLabel} · {currentCarouselProject.roleLabel}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                {currentCarouselProject.liveUrl && (
                  <a
                    href={currentCarouselProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
                  >
                    <span>Live Link</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setActiveProject(currentCarouselProject)}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap"
                >
                  <span>Project Details</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {carouselProjects.length > 1 && (
                  <div className="ml-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={rotatePrev}
                      aria-label="Previous project"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 text-[#0B1220] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={rotateNext}
                      aria-label="Next project"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 text-[#0B1220] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {filter === 'featured' && (
              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#111827] px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-sm text-slate-300">
                  Displaying <span className="font-semibold text-white">1 curated project per category</span> ({featuredProjects.length} total). Click any category tab above or expand all categories to inspect the full archive.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectFilter('all')}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#60A5FA] hover:bg-[#2563EB] whitespace-nowrap"
                >
                  <span>View All {PROJECTS_DATA.length} Projects</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}

        {visibleGroups.length > 0 && (
          <div className="mt-14 space-y-12 border-t border-white/10 pt-10">
            {visibleGroups.map(({meta, items}) => (
              <div key={meta.id}>
                <div className="mb-6 flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-xl font-bold text-[#60A5FA]">
                    {meta.title} ({items.length})
                  </h3>
                  <p className="text-xs text-slate-400">{meta.subtitle}</p>
                </div>

                <div
                  className={`grid grid-cols-1 gap-6 ${
                    items.length === 1
                      ? 'lg:grid-cols-2'
                      : items.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {items.map((project) => (
                    <ProjectGridCard
                      key={project.id}
                      project={project}
                      onInspect={setActiveProject}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111827] p-6 text-white sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-medium text-[#60A5FA]">
                  {activeProject.roleLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeProject.imageUrl && (
              <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#0B1220]">
                <img
                  src={activeProject.imageUrl}
                  alt={activeProject.imageAlt ?? activeProject.title}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            )}

            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {activeProject.details}
            </p>

            {activeProject.deliveryWorkflow && (
              <div className="mt-5 rounded-xl border border-white/10 bg-[#0B1220] p-4">
                <p className="text-xs font-semibold text-[#60A5FA]">
                  How the Order Was Converted &amp; Delivered
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeProject.deliveryWorkflow}
                </p>
              </div>
            )}

            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-400">
                Key Features &amp; Deliverables
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeProject.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeProject.verificationNote && (
              <p className="mt-6 rounded-xl border border-white/10 bg-[#0B1220] p-4 text-xs leading-relaxed text-slate-300">
                {activeProject.verificationNote}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                {activeProject.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    <span>{tech}</span>
                    {idx < activeProject.technologies.length - 1 && (
                      <span className="text-slate-500" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#60A5FA]"
                  >
                    <span>Open Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="min-h-[40px] rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
