import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { getProject, projects } from "@/data/projects";
import { pageMetadata, snippet } from "@/lib/seo";
import { JsonLd, projectJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };


  return pageMetadata({
    title: `${project.title} — ${project.domain}`,
    description: snippet(`${project.summary} Status: ${project.status}. Role: ${project.role.replace(/\.$/, "")}.`),
    path: `/projects/${project.slug}`,
    type: "article",
    ownImage: true,
  });
}

/** Navbar and footer form the shared App Shell; the URL-specific case study streams in. */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <>
      <Navbar variant="page" />
      <main id="main">
        <Suspense fallback={<div className="pt-[4.5rem]"><PageSkeleton /></div>}>
          <ProjectContent params={params} />
        </Suspense>
      </main>
      <Footer onHome={false} />
    </>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <>
      <JsonLd data={projectJsonLd(project)} />
      <ProjectDetails project={project} />
    </>
  );
}
