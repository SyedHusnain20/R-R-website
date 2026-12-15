import Link from "next/link";
import AdminNav from "@/components/Admin/AdminNav";
import { requireAdmin } from "@/lib/auth/session";
import { CATEGORIES, CATEGORY_LIST, isCategoryKey } from "@/lib/categories";
import type { ProjectRow } from "@/lib/types";
import { logout } from "./actions";
import { deleteProject, moveProject, togglePublished } from "./project-actions";

const btn = "border border-outline-variant rounded-sm px-3 py-2 text-xs hover:border-primary cursor-pointer";

export default async function AdminHome({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { supabase, user } = await requireAdmin();
  const { category } = await searchParams;
  const { data, error } = await supabase.from("projects").select("*").order("sort_order").order("created_at");
  const rows = (data ?? []) as ProjectRow[];
  const groups = CATEGORY_LIST.filter((c) => !isCategoryKey(category) || c.key === category);

  return (
    <main className="max-w-[820px] mx-auto px-5 py-10">
      <AdminNav current="projects" />
      <div className="flex flex-wrap justify-between gap-3 mb-6">
        <div>
          <h1 className="font-headline text-3xl font-bold">Projects</h1>
          <p className="text-on-surface-variant text-sm break-all">Signed in as {user.email}</p>
        </div>
        <div className="flex items-start gap-2">
          <Link href="/admin/projects/new" className="bg-primary text-on-primary rounded-sm px-3 py-2 text-xs font-semibold">New project</Link>
          <form action={logout}><button className={btn}>Sign out</button></form>
        </div>
      </div>

      <nav className="flex flex-wrap gap-2 mb-6">
        <Link href="/admin" className={btn}>All</Link>
        {CATEGORY_LIST.map((c) => (
          <Link key={c.key} href={`/admin?category=${c.key}`} className={btn}>{c.name}</Link>
        ))}
      </nav>
      {error && <p role="alert" className="text-secondary text-sm">Could not read projects: {error.message}</p>}

      {groups.map((group) => {
        const list = rows.filter((r) => r.category === group.key);
        return (
          <section key={group.key} className="mb-8">
            <h2 className={`font-headline font-bold border-l-4 pl-3 mb-3 ${CATEGORIES[group.key].style.bar}`}>{group.name}</h2>
            {list.length === 0 && <p className="text-sm text-on-surface-variant">No projects yet.</p>}
            <ul className="flex flex-col gap-3">
              {list.map((p, i) => (
                <li key={p.id} className="border border-outline-variant bg-surface-container-low rounded-sm p-4">
                  <p className="font-semibold break-words">{p.title}</p>
                  <p className={`text-xs mb-3 ${p.published ? "text-primary" : "text-secondary"}`}>{p.published ? "Published" : "Draft"}</p>
                  <div className="flex flex-wrap items-start gap-2">
                    <Link href={`/admin/projects/${p.id}`} className={btn}>Edit</Link>
                    <Link href={`/admin/preview/${p.id}`} className={btn}>Preview</Link>
                    <form action={togglePublished.bind(null, p.id, !p.published)}>
                      <button className={btn}>{p.published ? "Unpublish" : "Publish"}</button>
                    </form>
                    <form action={moveProject.bind(null, p.id, -1)}>
                      <button className={btn} disabled={i === 0} aria-label={`Move ${p.title} up`}>↑</button>
                    </form>
                    <form action={moveProject.bind(null, p.id, 1)}>
                      <button className={btn} disabled={i === list.length - 1} aria-label={`Move ${p.title} down`}>↓</button>
                    </form>
                    <details>
                      <summary className={btn}>Delete</summary>
                      <form action={deleteProject.bind(null, p.id)} className="mt-2">
                        <button className={`${btn} text-secondary`}>Confirm delete</button>
                      </form>
                    </details>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
