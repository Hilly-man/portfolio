import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectsBrowser, type ProjectGroup } from "@/components/projects/ProjectsBrowser";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { pageMetadata, snippet } from "@/lib/seo";
import { JsonLd, projectsJsonLd } from "@/lib/structured-data";
import type { ProjectStatus } from "@/types";

const liveTitles = projects.filter((p) => p.status === "Live").map((p) => p.title);

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: snippet(
    `Projects by ${profile.name}, with role, stack and real status for each. Live: ${liveTitles.join(", ")}. Plus products in active development.`,
    170,
  ),
  path: "/projects",
});

/**
 * Projects are grouped by where they really are. Empty groups are hidden,
 * so adding a project is a data change only (src/data/projects.ts).
 */
const groupDefs: (Omit<ProjectGroup, "items"> & { statuses: ProjectStatus[] })[] = [
  {
    id: "live",
    label: "Live",
    title: "Live software, running right now",
    description:
      "Businesses and platforms that are public and in use today — the work where requirements, delivery and real users meet.",
    statuses: ["Live", "Completed", "Client Project"],
  },
  {
    id: "in-development",
    label: "In Development",
    title: "Products in active development",
    description:
      "What I'm building now. Scope and architecture are defined — each case study explains the problem, the decisions and the trade-offs behind them.",
    statuses: ["In Development", "Prototype"],
  },
  {
    id: "concepts",
    label: "Concepts",
    title: "Concepts",
    description: "Ideas that have been scoped but not yet built.",
    statuses: ["Concept", "Experiment"],
  },
];

const groups: ProjectGroup[] = groupDefs
  .map(({ statuses, ...g }) => ({
    ...g,
    items: projects
      .map((project, index) => ({ project, index }))
      .filter(({ project }) => statuses.includes(project.status)),
  }))
  .filter((g) => g.items.length > 0);

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={projectsJsonLd(projects)} />
      <Navbar variant="page" />
      <main id="main" className="pt-[4.5rem]">
        <div className="container-page pb-24 pt-14 md:pb-32 md:pt-20">
          <header>
            <h1 className="text-balance text-5xl font-semibold tracking-tight md:text-7xl">
              Everything I&apos;m building.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted md:text-xl">
              Live platforms first, then the products in development — each with its real status,
              my role and the stack behind it.
            </p>
          </header>
          <ProjectsBrowser groups={groups} total={projects.length} />
        </div>
      </main>
      <Footer onHome={false} />
    </>
  );
}
