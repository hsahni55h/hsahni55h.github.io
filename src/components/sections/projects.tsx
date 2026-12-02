// © 2024-2026 Himanshu Sahni. Licensed under CC BY-NC 4.0.
// https://github.com/hsahni55h/hsahni55h.github.io — Attribution required.

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, type Project } from "@/content";

// ── Icons ───────────────────────────────────────────────────
function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function VideoIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
    </svg>
  );
}

// ── Course / context label ──────────────────────────────────
function ProjectContext({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs font-mono tracking-[1px] text-cyber-violet ${className}`}
    >
      <p>
        {project.course ? (
          <>
            <span className="text-cyber-muted">Chalmers MSc course · </span>
            {project.course}
          </>
        ) : (
          <span className="text-cyber-muted">Personal project</span>
        )}
      </p>
      {project.status && (
        <span className="whitespace-nowrap rounded-full border border-cyber-green/40 bg-cyber-green/10 px-2 py-0.5 text-cyber-green uppercase tracking-[2px]">
          ● {project.status}
        </span>
      )}
    </div>
  );
}

// ── Project Detail Modal ────────────────────────────────────
function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative w-full max-w-2xl max-h-[85vh] max-h-[85dvh] overflow-y-auto overscroll-contain rounded-2xl border border-cyber-border bg-[#050f1f] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 pb-4 bg-[#050f1f] border-b border-cyber-border">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-heading leading-tight">
              {project.title}
            </h3>
            {project.period && (
              <p className="text-xs font-mono font-medium text-(--date-text) mt-1 tracking-[2px]">
                {project.period}
              </p>
            )}
            <ProjectContext project={project} className="mt-1" />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 pointer-coarse:min-h-11 rounded-lg text-xs font-medium text-cyber-muted hover:text-cyber-cyan border border-cyber-border hover:border-cyber-cyan transition-colors"
              >
                <GitHubIcon />
                Code
                <ExternalLinkIcon />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2 pointer-coarse:p-3 rounded-lg text-cyber-muted hover:text-cyber-cyan hover:bg-white/5 transition-colors"
              aria-label="Close"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {project.tagline && (
            <p className="text-sm italic text-cyber-cyan/90 leading-relaxed">
              {project.tagline}
            </p>
          )}
          {/* Bullets */}
          <ul className="space-y-3">
            {project.bullets.map((bullet, j) => (
              <li
                key={j}
                className="text-sm text-foreground/85 leading-relaxed flex gap-2"
              >
                <span className="text-cyber-cyan mt-0.5 shrink-0">▸</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {project.statusNote && (
            <p className="text-xs font-mono text-cyber-muted leading-relaxed tracking-[0.5px]">
              {project.statusNote}
            </p>
          )}

          {/* Videos */}
          {project.videos && project.videos.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-mono text-cyber-muted uppercase tracking-[3px]">
                Demo
              </p>
              <div
                className={`grid gap-3 ${project.videos.length > 1 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}
              >
                {project.videos.map((video, vi) => (
                  <video
                    key={vi}
                    src={video}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full rounded-lg border border-cyber-border"
                  >
                    <track kind="captions" />
                  </video>
                ))}
              </div>
            </div>
          )}

          {/* Tech stack */}
          <div className="pt-4 border-t border-cyber-border">
            <p className="text-xs font-mono text-cyber-muted uppercase tracking-[3px] mb-3">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="chip text-xs font-mono px-2.5 py-1 rounded-md tracking-[0.5px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Projects Section ────────────────────────────────────────
export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const fade = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Deep links (e.g. /projects#genai-launchpad from the CV) reveal the card,
  // highlight it and open its details, where the Code link lives.
  useEffect(() => {
    let open: ReturnType<typeof setTimeout> | undefined;
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const project = projects.find((p) => p.id === id);
      if (!project) return;
      clearTimeout(fade.current);
      clearTimeout(open);
      setHighlighted(id);
      const reveal = () =>
        document.getElementById(id)?.scrollIntoView({ block: "start" });
      requestAnimationFrame(reveal);
      open = setTimeout(() => {
        reveal();
        setSelected(project);
      }, 450);
    };
    const t = setTimeout(openFromHash, 0);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      clearTimeout(t);
      clearTimeout(open);
      clearTimeout(fade.current);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  const closeModal = () => {
    setSelected(null);
    // Keep the deep-linked card highlighted briefly after the pop-up closes.
    clearTimeout(fade.current);
    fade.current = setTimeout(() => setHighlighted(null), 2000);
  };

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-heading mb-16 tracking-[2px] uppercase flex items-center gap-5"
        >
          Projects
          <span className="flex-1 h-px bg-gradient-to-r from-cyber-border to-transparent" />
        </motion.h2>

        <ul className="space-y-5">
          {projects.map((project, i) => {
            const hasDemo = !!project.videos?.length;
            return (
              <motion.li
                key={project.id}
                id={project.id}
                className="scroll-mt-24"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-haspopup="dialog"
                  className={`group w-full text-left rounded-xl border p-5 sm:p-6 bg-[#050f1f]/80 hover:border-cyber-cyan/40 focus-visible:border-cyber-cyan transition-all duration-700 ${
                    highlighted === project.id
                      ? "border-cyber-cyan ring-2 ring-cyber-cyan/50 shadow-[0_0_24px_rgba(0,245,255,0.25)]"
                      : "border-cyber-border"
                  }`}
                >
                  {/* Title + period */}
                  <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <h3 className="text-base sm:text-lg font-bold text-heading group-hover:text-cyber-cyan transition-colors leading-snug">
                      {project.title}
                    </h3>
                    {project.period && (
                      <span className="self-end sm:self-start shrink-0 whitespace-nowrap text-xs font-mono date-pill px-3 py-1 rounded-full tracking-[1px]">
                        {project.period}
                      </span>
                    )}
                  </div>

                  <ProjectContext project={project} className="mt-2" />

                  {project.tagline && (
                    <p className="mt-3 text-sm italic text-cyber-cyan/90 leading-relaxed">
                      {project.tagline}
                    </p>
                  )}

                  <p
                    className={`${project.tagline ? "mt-2" : "mt-3"} text-sm text-foreground/85 leading-relaxed`}
                  >
                    {project.summary ?? project.bullets[0]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="chip text-xs font-mono px-2 py-0.5 rounded-full tracking-[0.5px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-cyber-border flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono tracking-[1px] text-cyber-muted">
                    <span className="text-cyber-cyan/80 group-hover:text-cyber-cyan transition-colors">
                      View details →
                    </span>
                    {hasDemo && (
                      <span className="inline-flex items-center gap-1.5">
                        <VideoIcon className="w-3.5 h-3.5" /> Demo video
                      </span>
                    )}
                    {project.github && (
                      <span className="inline-flex items-center gap-1.5">
                        <GitHubIcon className="w-3.5 h-3.5" /> Source code
                      </span>
                    )}
                  </div>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}
