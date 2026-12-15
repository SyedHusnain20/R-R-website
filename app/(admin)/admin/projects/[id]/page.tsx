import { notFound } from "next/navigation";
import ProjectForm from "@/components/Admin/ProjectForm";
import { requireAdmin } from "@/lib/auth/session";
import { toValues } from "@/lib/project-schema";
import type { ProjectRow } from "@/lib/types";

/** /admin/projects/new creates; /admin/projects/<id> edits. */
export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;

  let row: ProjectRow | null = null;
  if (id !== "new") {
    const { data } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    row = data as ProjectRow;
  }

  return (
    <main className="max-w-[720px] mx-auto px-5 py-10">
      <h1 className="font-headline text-2xl font-bold mb-6">{row ? "Edit project" : "New project"}</h1>
      <ProjectForm id={row?.id ?? null} values={toValues(row)} published={row?.published ?? false} />
    </main>
  );
}
