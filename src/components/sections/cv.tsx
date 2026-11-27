// © 2024-2026 Himanshu Sahni. Licensed under CC BY-NC 4.0.
// https://github.com/hsahni55h/hsahni55h.github.io — Attribution required.

"use client";

import { useEffect, useRef, useState } from "react";
import { cvConfig, getCv, type CvEntry } from "@/content/cv";

/** US Letter at 96 CSS px per inch. */
const PAPER_WIDTH = 816;

const icons: Record<string, React.ReactNode> = {
  phone: (
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  ),
  email: (
    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V8l8 4.9 8-4.9v-.7z" />
  ),
  web: (
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4a14 14 0 0 1 1.9 4h-3.8A14 14 0 0 1 12 4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4zm.8 2h2.9a15.7 15.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.3-3.6A15.7 15.7 0 0 0 8 8zm4 12a14 14 0 0 1-1.9-4h3.8A14 14 0 0 1 12 20zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6a15.7 15.7 0 0 0 1.4-3.6h2.9a8 8 0 0 1-4.3 3.6zm1.7-5.6a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4z" />
  ),
  linkedin: (
    <path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2zM8 19H5V9.5h3zM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5zM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.8 13 12.8 14.3V19h-3V9.5h2.9v1.3a3.2 3.2 0 0 1 2.9-1.6c3 0 3.6 2 3.6 4.6z" />
  ),
  github: (
    <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1a3.6 3.6 0 0 1 .1 2.7 3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
  ),
};

function Entry({ entry }: { entry: CvEntry }) {
  return (
    <div className="cv-entry">
      <div className="cv-entry-head">
        <span>
          <b>{entry.title}</b>
          {entry.role && (
            <>
              , <i>{entry.role}</i>
            </>
          )}
          {entry.location && <> | {entry.location}</>}
        </span>
        {entry.period && <span className="cv-date">{entry.period}</span>}
      </div>
      {entry.bullets.length > 0 && (
        <ul>
          {entry.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {entry.groups?.map((g) => (
        <div key={g.title} className="cv-subgroup">
          <div className="cv-subgroup-title">{g.title}</div>
          {g.bullets.length > 0 && (
            <ul>
              {g.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

function CvDocument({ fontClassName }: { fontClassName?: string }) {
  const cv = getCv();
  return (
    <article className={`cv-paper ${fontClassName ?? ""}`} aria-label={`${cv.name} — CV`}>
      <header className="cv-header">
        <h1>{cv.name}</h1>
        <p className="cv-contacts">
          {cv.contacts.map((c, i) => (
            <span key={c.kind}>
              {i > 0 && <span className="cv-sep">|</span>}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {icons[c.kind]}
              </svg>
              <a href={c.href} className={c.kind === "web" ? "cv-strong" : undefined}>
                {c.label}
              </a>
            </span>
          ))}
        </p>
      </header>

      <p className="cv-summary">{cv.summary}</p>

      <section>
        <h2>Skills</h2>
        <table className="cv-skills">
          <tbody>
            {cv.skillRows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Professional Experience</h2>
        {cv.experience.map((e) => (
          <Entry key={`${e.title}-${e.role}`} entry={e} />
        ))}
      </section>

      <section>
        <h2>Relevant Projects</h2>
        {cv.projects.map((p) => (
          <Entry key={p.title} entry={p} />
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {cv.education.map((e) => (
          <Entry key={e.title} entry={e} />
        ))}
      </section>
    </article>
  );
}

export function Cv({ fontClassName }: { fontClassName?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [height, setHeight] = useState(0);
  const [pdfReady, setPdfReady] = useState(true);
  const pdfHref = `/${cvConfig.pdfFileName}`;

  useEffect(() => {
    const frame = frameRef.current;
    const paper = paperRef.current;
    if (!frame || !paper) return;
    const update = () => {
      setScale(Math.min(1, frame.clientWidth / PAPER_WIDTH));
      setHeight(paper.offsetHeight);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(frame);
    ro.observe(paper);
    return () => ro.disconnect();
  }, []);

  // The PDF is generated after `next build`; in `next dev` it may not exist yet.
  useEffect(() => {
    fetch(pdfHref, { method: "HEAD" })
      .then((r) => setPdfReady(r.ok))
      .catch(() => setPdfReady(false));
  }, [pdfHref]);

  return (
    <section id="cv" className="cv-route py-24 px-4 sm:px-6">
      <div className="max-w-[816px] mx-auto">
        <div className="cv-toolbar mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4 tracking-[2px] uppercase flex items-center gap-5">
            CV
            <span className="flex-1 h-px bg-gradient-to-r from-cyber-border to-transparent" />
          </h2>
          <p className="text-foreground mb-6">One page, generated from the same content as this site.</p>
          <div className="flex flex-wrap gap-3">
            {pdfReady ? (
              <a
                href={pdfHref}
                download={cvConfig.pdfFileName}
                className="inline-flex items-center gap-2 min-h-11 px-5 rounded-lg border border-cyber-cyan/60 bg-cyber-cyan/10 text-heading font-mono text-sm tracking-[2px] uppercase hover:bg-cyber-cyan/20 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v3h16v-3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Download PDF
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => window.print()}
              className={
                pdfReady
                  ? "inline-flex items-center min-h-11 px-5 rounded-lg border border-cyber-border text-foreground font-mono text-sm tracking-[2px] uppercase hover:border-cyber-cyan/40 transition-colors"
                  : "inline-flex items-center min-h-11 px-5 rounded-lg border border-cyber-cyan/60 bg-cyber-cyan/10 text-heading font-mono text-sm tracking-[2px] uppercase hover:bg-cyber-cyan/20 transition-colors"
              }
            >
              {pdfReady ? "Print" : "Print / Save as PDF"}
            </button>
          </div>
        </div>

        <div ref={frameRef} className="cv-frame" style={{ height: scale ? height * scale : undefined }}>
          <div
            ref={paperRef}
            className="cv-scale"
            style={{ transform: `scale(${scale || 1})`, visibility: scale ? "visible" : "hidden" }}
          >
            <CvDocument fontClassName={fontClassName} />
          </div>
        </div>
      </div>
    </section>
  );
}
