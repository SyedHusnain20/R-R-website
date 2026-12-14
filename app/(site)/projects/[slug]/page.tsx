import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES } from "@/lib/categories";
import { getProjectBySlug } from "@/lib/projects";

// TEMPORARY detail page so project cards don't 404.
// Phase 4 replaces this with the full case-study page.

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.tagline };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const category = CATEGORIES[project.category];

  return (
    <article className="max-w-[820px] mx-auto px-5 md:px-8 pt-32 pb-24">
      <Link
        href="/#projects"
        className="font-mono-custom text-xs text-primary hover:underline"
      >
        Back to all projects
      </Link>
      <p className="font-mono-custom text-xs text-on-surface-variant mt-8 mb-3">
        {category.name}
      </p>
      <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight mb-6">
        {project.title}
      </h1>
      <p className="text-on-surface-variant leading-relaxed whitespace-pre-line">
        {project.description || project.tagline}
      </p>
    </article>
  );
}
