import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Full case-study detail modal with multi-image/slide gallery viewer,
 * Problem / Approach / Outcome breakdown, and Live / PDF download actions.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Reset active slide when opening a different project
  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  // Escape key handler and scroll lock
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && project.gallery.length > 1) {
        setActiveIndex((prev) => (prev + 1) % project.gallery.length);
      } else if (event.key === 'ArrowLeft' && project.gallery.length > 1) {
        setActiveIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasMultipleSlides = project.gallery.length > 1;
  const activeSlide = project.gallery[activeIndex] ?? {
    src: project.thumbnail,
    alt: project.thumbnailAlt,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-5 py-4 sm:px-8 sm:py-5 dark:border-zinc-800">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span>{project.typeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.yearOrTag}</span>
            </div>
            <h2
              id="modal-project-title"
              className="mt-1 text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-50"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          {/* Gallery Viewer */}
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="relative aspect-[16/10] w-full bg-zinc-100 dark:bg-zinc-900">
              <SafeImage
                src={activeSlide.src}
                alt={activeSlide.alt}
                eager
                className="h-full w-full object-contain"
              />

              {hasMultipleSlides && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
                      )
                    }
                    aria-label="Previous visual"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200/80 bg-white/90 text-zinc-900 shadow-sm backdrop-blur-xs transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:bg-zinc-900"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % project.gallery.length)
                    }
                    aria-label="Next visual"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200/80 bg-white/90 text-zinc-900 shadow-sm backdrop-blur-xs transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:bg-zinc-900"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {(activeSlide.caption || hasMultipleSlides) && (
              <div className="flex flex-col gap-3 border-t border-zinc-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {activeSlide.caption || activeSlide.alt}
                </p>
                {hasMultipleSlides && (
                  <span className="tabular-nums text-xs font-medium text-zinc-500 whitespace-nowrap shrink-0 dark:text-zinc-400">
                    {activeIndex + 1} / {project.gallery.length}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Thumbnail selector strip for multi-visual projects */}
          {hasMultipleSlides && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {project.gallery.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View slide ${idx + 1}`}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    idx === activeIndex
                      ? 'border-blue-600 ring-1 ring-blue-600 dark:border-blue-400 dark:ring-blue-400'
                      : 'border-zinc-200 opacity-70 hover:opacity-100 dark:border-zinc-800'
                  }`}
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Action links (Download PDF / Live Link) */}
          {(project.liveUrl || project.pdfUrl) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  <span>Live link</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.pdfUrl && (
                <a
                  href={project.pdfUrl}
                  download
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  <Download className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>{project.pdfLabel || 'Download PDF'}</span>
                </a>
              )}
            </div>
          )}

          {/* Structured Case Study Prose */}
          <div className="mt-7 grid gap-6 border-t border-zinc-200 pt-6 md:grid-cols-2 dark:border-zinc-800">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                The Problem
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.problem}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                My Approach
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.approach}
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                Outcome &amp; Key Learning
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Role & Tools Metadata */}
          <div className="mt-6 grid gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-2 dark:border-zinc-800">
            <div>
              <span className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                My Role
              </span>
              <span className="mt-1 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {project.role}
              </span>
            </div>

            <div>
              <span className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                Tools Used
              </span>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-800 dark:text-zinc-200">
                {project.tools.map((tool, index) => (
                  <span key={tool} className="inline-flex items-center gap-2">
                    {index > 0 && (
                      <span aria-hidden="true" className="text-zinc-400">
                        ·
                      </span>
                    )}
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
