import { getProject, projects } from "@/data/projects";
import { ogSize, renderOgImage } from "@/lib/og-image";
import { renderProjectOgImage } from "@/lib/og-project";

export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? renderProjectOgImage(project) : renderOgImage();
}
