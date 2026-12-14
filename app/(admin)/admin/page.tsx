import { LogOut } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { logout } from "./actions";

export default async function AdminHome() {
  const { supabase, user } = await requireAdmin();

  // Read as the admin, so drafts are included. Confirms database access works.
  const { data, error } = await supabase.from("projects").select("published");
  const drafts = data?.filter((p) => !p.published).length ?? 0;

  return (
    <main className="max-w-[720px] mx-auto px-5 py-16">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-10">
        <div>
          <h1 className="font-headline text-3xl font-bold mb-2">Admin panel</h1>
          <p className="text-on-surface-variant text-sm break-all">Signed in as {user.email}</p>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="inline-flex items-center gap-2 border border-outline-variant rounded-sm px-4 py-2.5 font-mono-custom text-xs uppercase tracking-widest hover:border-primary transition-colors cursor-pointer"
          >
            <LogOut size={14} aria-hidden="true" /> Sign out
          </button>
        </form>
      </div>

      <div className="border border-outline-variant bg-surface-container-low rounded-sm p-6 text-sm leading-relaxed">
        {error ? (
          <p className="text-secondary">Could not read the projects table: {error.message}</p>
        ) : (
          <p>
            {data.length} projects in the database ({drafts} drafts).
          </p>
        )}
        <p className="text-on-surface-variant mt-3">The project manager arrives in Phase 6.</p>
      </div>
    </main>
  );
}
