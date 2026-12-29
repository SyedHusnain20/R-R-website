"use client";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { useState, useTransition } from "react";
import { createUploadUrl, saveProject } from "@/app/(admin)/admin/project-actions";
import { CATEGORY_LIST } from "@/lib/categories";
import { compressImage } from "@/lib/client/compress-image";
import { PROJECT_ICON_NAMES } from "@/lib/icons";
import { projectSchema } from "@/lib/project-schema";
import MarkdownField from "./MarkdownField";
import MediaField, { type MediaKind } from "./MediaField";
import PairsEditor from "./PairsEditor";
import { focusRing, inputClass } from "./styles";

type Field =
  | { type: "text"; name: string; label: string }
  | { type: "textarea"; name: string; label: string; rows: number }
  | { type: "markdown"; name: string; label: string; rows: number }
  | { type: "pairs"; name: string; label: string; first: string; second: string; add: string; long?: boolean }
  | { type: "image" | "file" | "images"; name: string; label: string };

const SECTIONS: [string, Field[]][] = [
  ["Basics", [
    { type: "text", name: "title", label: "Title" },
    { type: "text", name: "slug", label: "Slug (leave blank to create from title)" },
    { type: "textarea", name: "tagline", label: "Tagline", rows: 2 },
    { type: "text", name: "tag", label: "Card tag" },
    { type: "image", name: "cover_image", label: "Cover image" },
    { type: "textarea", name: "techs", label: "Tech stack (one per line)", rows: 4 },
  ]],
  ["Overview", [
    { type: "markdown", name: "description", label: "Description (Markdown)", rows: 10 },
  ]],
  ["Workflow", [
    { type: "pairs", name: "workflow_steps", label: "Workflow steps", first: "Title", second: "Description", add: "Add step", long: true },
    { type: "image", name: "workflow_image", label: "Workflow diagram" },
  ]],
  ["Case study", [
    { type: "markdown", name: "problem", label: "Problem (Markdown)", rows: 5 },
    { type: "markdown", name: "solution", label: "Solution (Markdown)", rows: 5 },
    { type: "markdown", name: "results", label: "Results (Markdown)", rows: 5 },
    { type: "pairs", name: "metrics", label: "Metrics", first: "Value", second: "Label", add: "Add metric" },
  ]],
  ["Media", [
    { type: "text", name: "video_url", label: "Video link (YouTube or Vimeo)" },
    { type: "images", name: "gallery_images", label: "Gallery images" },
  ]],
  ["Resources", [
    { type: "file", name: "presentation_url", label: "Presentation (PDF or PPTX)" },
    { type: "text", name: "live_url", label: "Live link" },
    { type: "text", name: "repo_url", label: "Repository link" },
    { type: "text", name: "client", label: "Client" },
    { type: "text", name: "year", label: "Year" },
  ]],
];

const MB = 1024 * 1024;

export default function ProjectForm({ id, values, published }: { id: string | null; values: Record<string, string>; published: boolean }) {
  const [message, setMessage] = useState("");
  const [uploads, setUploads] = useState(0);
  const [pending, startTransition] = useTransition();
  const uploading = uploads > 0;

  /** Shrinks images, sends the file straight to Storage and returns its public link. */
  async function uploadFile(file: File, kind: MediaKind): Promise<string> {
    setUploads((n) => n + 1);
    try {
      const ready = kind === "image" ? await compressImage(file) : file;
      const limit = kind === "image" ? 5 : 25;
      if (ready.size > limit * MB) {
        throw new Error(`${file.name} is over ${limit} MB${kind === "image" ? " even after shrinking" : ""}`);
      }

      const target = await createUploadUrl(kind === "image" ? "project-images" : "project-files", ready.name);
      if (!target.uploadUrl || !target.publicUrl) throw new Error(target.error ?? "could not get an upload link");

      const body = new FormData();
      body.append("cacheControl", "3600");
      body.append("", ready);
      const res = await fetch(target.uploadUrl, { method: "PUT", body });
      if (!res.ok) throw new Error(`Storage refused the file (${res.status})`);
      return target.publicUrl;
    } finally {
      setUploads((n) => n - 1);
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
                <select name="category" defaultValue={values.category} className={inputClass}>
                  {CATEGORY_LIST.map((c) => <option key={c.key} value={c.key}>{c.name}</option>)}
                </select>
              </label>
              <label className="block text-sm mt-4">Home page showcase slot
                <select name="showcase_slot" defaultValue={values.showcase_slot ?? ""} className={inputClass}>
                  <option value="">Not featured in Selected Work</option>
                  <option value="large">Large showcase (1 per row — max 2)</option>
                  <option value="small">Small showcase (2 side-by-side — max 2)</option>
                </select>
              </label>
              <label className="block text-sm mt-4">Icon (used when there is no cover image)
                <select name="icon" defaultValue={values.icon ?? ""} className={inputClass}>
                  <option value="">Default</option>
                  {PROJECT_ICON_NAMES.map((n) => <option key={n}>{n}</option>)}
                </select>
              </label>
            </>
          )}
          {fields.map((field) => (
            <div key={field.name} className="mt-4">
              {field.type === "text" && (
                <label className="block text-sm">{field.label}
                  <input name={field.name} defaultValue={values[field.name]} className={inputClass} />
                </label>
              )}
              {field.type === "textarea" && (
                <label className="block text-sm">{field.label}
                  <textarea name={field.name} rows={field.rows} defaultValue={values[field.name]} className={inputClass} />
                </label>
              )}
              {field.type === "markdown" && (
                <MarkdownField name={field.name} label={field.label} rows={field.rows} defaultValue={values[field.name] ?? ""} />
              )}
              {field.type === "pairs" && (
                <PairsEditor
                  name={field.name}
                  label={field.label}
                  first={field.first}
                  second={field.second}
                  addLabel={field.add}
                  longSecond={field.long}
                  defaultValue={values[field.name] ?? ""}
                />
              )}
              {(field.type === "image" || field.type === "file" || field.type === "images") && (
                <MediaField
                  name={field.name}
                  label={field.label}
                  kind={field.type === "file" ? "file" : "image"}
                  multiple={field.type === "images"}
                  defaultValue={values[field.name] ?? ""}
                  upload={uploadFile}
                  disabled={uploading}
                  onMessage={setMessage}
                />
              )}
            </div>
          ))}
        </details>
      ))}

      <p role="alert" className="text-secondary text-sm empty:hidden">{message}</p>
      <div className="flex flex-wrap gap-3">
        {buttons.map(([value, label]) => (
          <button key={value} value={value} disabled={pending || uploading} className={`border border-primary rounded-sm px-4 py-3 text-sm cursor-pointer disabled:opacity-60 ${focusRing}`}>
            {label}
          </button>
        ))}
        <Link href="/admin" className="px-4 py-3 text-sm text-on-surface-variant">Cancel</Link>
      </div>
    </form>
  );
}
