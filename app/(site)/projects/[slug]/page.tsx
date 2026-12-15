import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProjectDetail from "@/components/ProjectDetail";
import { CATEGORIES } from "@/lib/categories";
import { safeUrl } from "@/lib/media";
import { getAdjacentProjects, getProjectBySlug, getPublishedProjects } from "@/lib/projects";
import type { Project } from "@/lib/types";

const baseUrl = "https://rrdigitalsolutions.org";

type Props = { params: Promise<{ slug: string }> };

// Pages are built ahead of time. Projects added later are rendered on first
// visit, and admin saves refresh them instantly through PROJECTS_TAG.
export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

/** Tagline, else the start of the overview, so a page never lacks a description. */
function summarize({ tagline, description, title }: Project): string {
  const plain = description
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#*_`>|]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return tagline || plain.slice(0, 160) || `${title}, a project by R&R Digital Solutions`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  const url = `${baseUrl}/projects/${project.slug}`;
  const description = summarize(project);
  const cover = safeUrl(project.coverImage);
  // Without a cover image the square site logo is used, and a big banner card
  // would crop it, so fall back to the small "summary" card in that case.
  const image = cover ?? "/logo.png";

  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "en_US",
      siteName: "R&R Digital Solutions",
      url,
      title: project.title,
      description,
      images: [{ url: image, alt: project.title }],
    },
    twitter: {
      card: cover ? "summary_large_image" : "summary",
      title: project.title,
      description,
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const { previous, next } = await getAdjacentProjects(slug);

  const url = `${baseUrl}/projects/${project.slug}`;
  const image = safeUrl(project.coverImage);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.title,
    description: summarize(project),
    url,
    mainEntityOfPage: url,
    dateModified: project.updatedAt,
    image: image ? new URL(image, baseUrl).href : undefined,
    genre: CATEGORIES[project.category].name,
    keywords: project.techs.join(", ") || undefined,
    dateCreated: project.year ? String(project.year) : undefined,
    creator: { "@type": "Organization", name: "R&R Digital Solutions", url: baseUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so text typed in the admin can't close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProjectDetail project={project} previous={previous} next={next} />
    </>
  );
}
