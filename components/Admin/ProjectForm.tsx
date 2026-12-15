"use client";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { useState, useTransition } from "react";
import { createUploadUrl, saveProject } from "@/app/(admin)/admin/project-actions";
import { CATEGORY_LIST } from "@/lib/categories";
import { PROJECT_ICON_NAMES } from "@/lib/icons";
import { projectSchema } from "@/lib/project-schema";

const input = "w-full mt-1 bg-surface-container-lowest border border-outline-variant rounded-sm px-3 py-2.5 text-base focus:border-primary focus:outline-none";

type Kind = "image" | "file";
type Field = [name: string, label: string, rows?: number, upload?: Kind];

const SECTIONS: [string, Field[]][] = [
  ["Basics", [["title", "Title"], ["slug", "Slug (leave blank to create from title)"], ["tagline", "Tagline", 2], ["tag", "Card tag"], ["cover_image", "Cover image", 0, "image"], ["techs", "Tech stack (one per line)", 4]]],
  ["Overview", [["description", "Description (Markdown)", 10]]],
  ["Workflow", [["workflow_steps", "Steps, one per line: Title | Description", 6], ["workflow_image", "Workflow diagram", 0, "image"]]],
  ["Case study", [["problem", "Problem (Markdown)", 5], ["solution", "Solution (Markdown)", 5], ["results", "Results (Markdown)", 5], ["metrics", "Metrics, one per line: Value | Label", 3]]],
  ["Media", [["video_url", "Video link (YouTube or Vimeo)"], ["gallery_images", "Gallery images (one link per line)", 4, "image"]]],
  ["Resources", [["presentation_url", "Presentation (PDF or PPTX)", 0, "file"], ["live_url", "Live link"], ["repo_url", "Repository link"], ["client", "Client"], ["year", "Year"]]],
];

export default function ProjectForm({ id, values, published }: { id: string | null; values: Record<string, string>; published: boolean }) {
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [pending, startTransition] = useTransition();

  async function upload(picker: HTMLInputElement, name: string, kind: Kind) {
    const file = picker.files?.[0];
    const field = picker.form?.elements.namedItem(name) as HTMLInputElement | null;
    if (!file || !field) return;
    const limit = kind === "image" ? 5 : 25;
    if (file.size > limit * 1024 * 1024) return setMessage(`That file is over ${limit} MB.`);

    setUploading(true);
    setMessage("Uploading...");
    try {
      const target = await createUploadUrl(kind === "image" ? "project-images" : "project-files", file.name);
      if (!target.uploadUrl) throw new Error(target.error);
      const body = new FormData();
      body.append("cacheControl", "3600");
      body.append("", file);
      const res = await fetch(target.uploadUrl, { method: "PUT", body });
      if (!res.ok) throw new Error(`Storage refused the file (${res.status})`);
      field.value = name === "gallery_images" && field.value ? `${field.value.trim()}\n${target.publicUrl}` : target.publicUrl;
      setMessage("Uploaded. Save the project to keep it.");
    } catch (error) {
      setMessage(`Upload failed: ${error instanceof Error ? error.message : "unknown error"}`);
    } finally {
      setUploading(false);
      picker.value = "";
    }
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const publish = button ? button.value === "publish" : published;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const check = projectSchema.safeParse(data);
    if (!check.success) return setMessage(check.error.issues.map((i) => i.message).join(". "));

    setMessage("");
    startTransition(async () => {
      try {
        const result = await saveProject(id, data, publish);
        if (result?.error) setMessage(result.error);
      } catch (error) {
        unstable_rethrow(error);
        setMessage("Could not reach the server. Try again.");
      }
    });
  }

  // The first button keeps the current status, so pressing Enter never changes it.
  const buttons = published
    ? [["publish", "Save changes"], ["draft", "Unpublish"]]
    : [["draft", "Save draft"], ["publish", "Publish"]];

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      {SECTIONS.map(([title, fields], index) => (
        <details key={title} open={index === 0} className="border border-outline-variant bg-surface-container-low rounded-sm p-4">
          <summary className="font-headline font-bold cursor-pointer">{title}</summary>
          {index === 0 && (
            <>
              <label className="block text-sm mt-4">Category
                <select name="category" defaultValue={values.category} className={input}>
                  {CATEGORY_LIST.map((c) => <option key={c.key} value={c.key}>{c.name}</option>)}
                </select>
              </label>
              <label className="block text-sm mt-4">Icon (used when there is no cover image)
                <select name="icon" defaultValue={values.icon ?? ""} className={input}>
                  <option value="">Default</option>
                  {PROJECT_ICON_NAMES.map((n) => <option key={n}>{n}</option>)}
                </select>
              </label>
            </>
          )}
          {fields.map(([name, label, rows, kind]) => (
            <div key={name} className="mt-4">
              <label className="block text-sm">{label}
                {rows ? (
                  <textarea name={name} rows={rows} defaultValue={values[name]} className={input} />
                ) : (
                  <input name={name} defaultValue={values[name]} className={input} />
                )}
              </label>
              {kind && (
                <input
                  type="file"
                  aria-label={`Upload: ${label}`}
                  accept={kind === "image" ? "image/jpeg,image/png,image/webp,image/avif,image/gif" : ".pdf,.pptx"}
                  disabled={uploading}
                  onChange={(e) => upload(e.currentTarget, name, kind)}
                  className="mt-2 text-xs max-w-full"
                />
              )}
            </div>
          ))}
        </details>
      ))}

      <p role="alert" className="text-secondary text-sm empty:hidden">{message}</p>
      <div className="flex flex-wrap gap-3">
        {buttons.map(([value, label]) => (
          <button key={value} value={value} disabled={pending || uploading} className="border border-primary rounded-sm px-4 py-3 text-sm cursor-pointer disabled:opacity-60">
            {label}
          </button>
        ))}
        <Link href="/admin" className="px-4 py-3 text-sm text-on-surface-variant">Cancel</Link>
      </div>
    </form>
  );
}
