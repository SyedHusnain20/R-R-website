"use client";

import { useId, useState } from "react";
import Markdown from "@/components/ProjectDetail/Markdown";
import { focusRing, inputClass } from "./styles";

/**
 * A Markdown textarea with a Write / Preview switch. The preview uses the same
 * renderer as the public project page. The textarea stays mounted while the
 * preview is shown, so its text is always part of the submitted form.
 */
export default function MarkdownField({
  name,
  label,
  rows,
  defaultValue,
}: {
  name: string;
  label: string;
  rows: number;
  defaultValue: string;
}) {
  const id = useId();
  const [value, setValue] = useState(defaultValue);
  const [preview, setPreview] = useState(false);

  const tab = (active: boolean) =>
    `px-3 py-1.5 text-xs rounded-sm border cursor-pointer ${focusRing} ${
      active ? "border-primary text-primary" : "border-outline-variant text-on-surface-variant hover:border-primary"
    }`;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm">{label}</label>
        <div role="group" aria-label={`${label}: view`} className="flex gap-1">
          <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)} className={tab(!preview)}>Write</button>
          <button type="button" aria-pressed={preview} onClick={() => setPreview(true)} className={tab(preview)}>Preview</button>
        </div>
      </div>

      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`${inputClass} ${preview ? "hidden" : ""}`}
      />

      {preview && (
        <div className="mt-1 min-h-24 border border-outline-variant bg-surface-container-lowest rounded-sm p-4" aria-label={`${label}: preview`}>
          {value.trim() ? <Markdown>{value}</Markdown> : <p className="text-sm text-on-surface-variant">Nothing to preview yet.</p>}
        </div>
      )}
    </div>
  );
}
