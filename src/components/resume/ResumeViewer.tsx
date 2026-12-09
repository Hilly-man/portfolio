"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, Printer } from "lucide-react";
import { useSyncExternalStore } from "react";
import { resumes, type ResumeVariantId } from "@/data/resumes";
import { cn } from "@/lib/utils";
import { ResumeSheet } from "./ResumeSheet";

const ids = resumes.map((r) => r.id);

function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

function readHash(): ResumeVariantId {
  const h = window.location.hash.replace("#", "") as ResumeVariantId;
  return ids.includes(h) ? h : "backend";
}

/** Tabs + actions + sheet. The selected variant lives in the URL hash (#backend / #fullstack). */
export function ResumeViewer({ availablePdfs }: { availablePdfs: string[] }) {
  const active = useSyncExternalStore(subscribe, readHash, () => "backend" as const);
  const resume = resumes.find((r) => r.id === active) ?? resumes[0];
  const hasPdf = availablePdfs.includes(resume.pdf);

  return (
    <>
      <div className="print:hidden">
        {/* Variant tabs */}
        <div role="tablist" aria-label="Resume version" className="inline-flex rounded-full border border-line bg-bg-elevated p-1">
          {resumes.map((r) => {
            const selected = r.id === active;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                id={`tab-${r.id}`}
                aria-selected={selected}
                aria-controls="resume-panel"
                onClick={() => {
                  window.location.hash = r.id;
                }}
                className={cn(
                  "relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                  selected ? "text-accent-contrast" : "text-fg-muted hover:text-fg",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="resume-tab"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{r.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Variant intro + actions */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="text-heading">{resume.title}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg-muted">{resume.tagline}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {resume.highlights.map((h) => (
                <li key={h} className="rounded-full border border-line px-3 py-1.5 text-sm text-fg">
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {hasPdf ? (
              <>
                <a
                  href={resume.pdf}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-contrast transition-colors hover:bg-fg hover:text-bg"
                >
                  <Download size={16} aria-hidden="true" /> Download PDF
                </a>
                <a
                  href={resume.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                >
                  <ExternalLink size={16} aria-hidden="true" /> Open in new tab
                </a>
              </>
            ) : null}
            <button
              type="button"
              onClick={() => window.print()}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors",
                hasPdf
                  ? "border border-line-strong hover:border-fg hover:bg-fg hover:text-bg"
                  : "bg-accent text-accent-contrast hover:bg-fg hover:text-bg",
              )}
            >
              <Printer size={16} aria-hidden="true" /> {hasPdf ? "Print" : "Print / Save as PDF"}
            </button>
          </div>
        </div>
      </div>

      {/* The document */}
      <div
        id="resume-panel"
        role="tabpanel"
        aria-labelledby={`tab-${resume.id}`}
        className="mt-12 rounded-3xl border border-line bg-surface/60 px-3 py-6 sm:px-8 sm:py-12 print:m-0 print:border-0 print:bg-transparent print:p-0"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={resume.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <ResumeSheet resume={resume} />
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
