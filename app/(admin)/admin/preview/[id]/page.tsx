import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { requireAdmin } from "@/lib/auth/session";
import { mapRowToProject } from "@/lib/projects";
import type { ProjectRow } from "@/lib/types";

export default async function PreviewProject({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { data } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();

  return (
    <>
      <p className="text-center text-sm p-3 border-b border-outline-variant">
        Preview of the saved version. <Link href={`/admin/projects/${id}`} className="text-primary underline">Back to editing</Link>
      </p>
      <ProjectDetail project={mapRowToProject(data as ProjectRow)} previous={null} next={null} />
    </>
  );
}
