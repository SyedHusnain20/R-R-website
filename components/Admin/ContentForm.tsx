"use client";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { saveContent } from "@/app/(admin)/admin/content-actions";
import { CONTENT_TYPES, parseContent, type ContentType, type FieldDef } from "@/lib/content/registry";
import { PROJECT_ICON_NAMES } from "@/lib/icons";
import { focusRing, inputClass } from "./styles";

/** One form for every simple content type, built from the registry. */
export default function ContentForm({
  type,
  id,
  values,
  published,
}: {
  type: ContentType;
  id: string | null;
  values: Record<string, string>;
  published: boolean;
}) {
  const fields: FieldDef[] = CONTENT_TYPES[type].fields;
  const formId = useId();
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    // Pressing Enter (no button) keeps the current status.
    const publish = button ? button.value === "publish" : published;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

    const check = parseContent(type, data);
    if (!check.success) return setMessage(check.error.issues.map((i) => i.message).join(". "));

    setMessage("");
    startTransition(async () => {
      try {
        const result = await saveContent(type, id, data, publish);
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
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      {fields.map((field) => {
        const fieldId = `${formId}-${field.name}`;
        const helpId = `${fieldId}-help`;
        return (
          <div key={field.name}>
            <label htmlFor={fieldId} className="block text-sm">
              {field.label}
              {field.required && <span className="text-secondary"> *</span>}
            </label>
            {field.kind === "textarea" || field.kind === "keywords" ? (
              <textarea
                id={fieldId}
                name={field.name}
                rows={field.rows ?? 3}
                maxLength={field.max}
                defaultValue={values[field.name]}
                aria-describedby={field.help ? helpId : undefined}
                className={inputClass}
              />
            ) : field.kind === "icon" ? (
              <select id={fieldId} name={field.name} defaultValue={values[field.name]} className={inputClass}>
                <option value="">Default</option>
                {PROJECT_ICON_NAMES.map((name) => <option key={name}>{name}</option>)}
              </select>
            ) : (
              <input
                id={fieldId}
                name={field.name}
                maxLength={field.max}
                defaultValue={values[field.name]}
                aria-describedby={field.help ? helpId : undefined}
                className={inputClass}
              />
            )}
            {field.help && <p id={helpId} className="text-xs text-on-surface-variant mt-1">{field.help}</p>}
          </div>
        );
      })}

      <p role="alert" className="text-secondary text-sm empty:hidden">{message}</p>
      <div className="flex flex-wrap gap-3">
        {buttons.map(([value, label]) => (
          <button
            key={value}
            value={value}
            disabled={pending}
            className={`border border-primary rounded-sm px-4 py-3 text-sm cursor-pointer disabled:opacity-60 ${focusRing}`}
          >
            {label}
          </button>
        ))}
        <Link href={`/admin/content/${type}`} className="px-4 py-3 text-sm text-on-surface-variant">Cancel</Link>
      </div>
    </form>
  );
}
