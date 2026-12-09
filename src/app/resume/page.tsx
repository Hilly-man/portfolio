import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ResumeViewer } from "@/components/resume/ResumeViewer";
import { profile } from "@/data/profile";
import { resumes } from "@/data/resumes";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, resumeJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description: `Resume of ${profile.name}, Software Engineer & Project Manager — Backend and Full-Stack versions to view, print or download as PDF.`,
  path: "/resume",
  type: "profile",
});

export default function ResumePage() {
  // Only offer download links for PDFs that actually exist in /public.
  const availablePdfs = resumes
    .map((r) => r.pdf)
    .filter((pdf) => existsSync(join(process.cwd(), "public", pdf)));

  return (
    <>
      <JsonLd data={resumeJsonLd()} />
      <div className="print:hidden">
        <Navbar variant="page" />
      </div>
      <main id="main" className="pt-[4.5rem] print:pt-0">
        <div className="container-page py-16 md:py-24 print:max-w-none print:p-0">
          <header className="mb-12 print:hidden">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-accent-ink" aria-hidden="true" />
              Resume
            </p>
            <h1 className="text-display mt-6">
              My <em className="font-serif font-normal italic text-accent-ink">resume.</em>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
              Two versions of the same story — one focused on backend engineering, one on full-stack
              product development. Pick the one that fits the role.
            </p>
          </header>
          <ResumeViewer availablePdfs={availablePdfs} />
        </div>
      </main>
      <div className="print:hidden">
        <Footer onHome={false} />
      </div>
    </>
  );
}
