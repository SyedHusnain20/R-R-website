"use client";

import { useId, useRef, useState } from "react";
import { inputClass, smallButton } from "./styles";

export type MediaKind = "image" | "file";
/** Uploads one file and resolves with its public link. Rejects with a readable error. */
export type UploadFn = (file: File, kind: MediaKind) => Promise<string>;

const lines = (value: string) => value.split("\n").map((s) => s.trim()).filter(Boolean);

function Thumb({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="grid h-20 w-full place-items-center border border-outline-variant rounded-sm text-[10px] text-on-surface-variant">
        Can&apos;t preview
      </div>
    );
  }
  return (
    // Admin-only preview of links that may point anywhere, so next/image can't be used.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-20 w-full object-cover border border-outline-variant rounded-sm bg-surface-container-lowest"
    />
  );
}

/**
 * Link field with an upload button, thumbnails and Replace / Remove buttons.
 * `multiple` turns it into a gallery: several links (one per line) that can be
 * reordered. The link field itself stays editable, so a link can still be pasted.
 */
export default function MediaField({
  name,
  label,
  kind,
  multiple = false,
  defaultValue,
  upload,
  disabled,
  onMessage,
}: {
  name: string;
  label: string;
  kind: MediaKind;
  multiple?: boolean;
  defaultValue: string;
  upload: UploadFn;
  disabled: boolean;
  onMessage: (message: string) => void;
}) {
  const inputId = useId();
  const picker = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(defaultValue);
  const items = multiple ? lines(value) : value.trim() ? [value.trim()] : [];

  const setItems = (list: string[]) => setValue(multiple ? list.join("\n") : (list[0] ?? ""));
  const move = (index: number, step: -1 | 1) => {
    const to = index + step;
    if (to < 0 || to >= items.length) return;
    const copy = [...items];
    [copy[index], copy[to]] = [copy[to], copy[index]];
    setItems(copy);
  };

  async function handleFiles(files: File[]) {
    if (files.length === 0) return;
    const done: string[] = [];
    try {
      for (const [i, file] of files.entries()) {
        onMessage(files.length > 1 ? `Uploading ${i + 1} of ${files.length}...` : "Uploading...");
        done.push(await upload(file, kind));
      }
      onMessage("Uploaded. Save the project to keep it.");
    } catch (error) {
      onMessage(`Upload failed: ${error instanceof Error ? error.message : "unknown error"}`);
    } finally {
      // Keep whatever did upload, even if a later file failed.
      if (done.length) setValue((v) => (multiple ? [...lines(v), ...done].join("\n") : done[done.length - 1]));
    }
  }

  const buttonText = multiple ? "Add images" : items.length ? `Replace ${kind}` : `Upload ${kind}`;

  return (
    <fieldset>
      <legend className="text-sm">{label}</legend>

      {kind === "image" && items.length > 0 && (
        <ul className="flex flex-wrap gap-3 mt-2">
          {items.map((src, i) => (
            <li key={`${src}-${i}`} className="w-32">
              <Thumb src={src} alt={`${label}${multiple ? ` ${i + 1}` : ""}: preview`} />
              <div className="flex flex-wrap gap-1 mt-1">
                {multiple && (
                  <>
                    <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Move image ${i + 1} earlier`} className={smallButton}>←</button>
                    <button type="button" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label={`Move image ${i + 1} later`} className={smallButton}>→</button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setItems(items.filter((_, j) => j !== i));
                    onMessage("Removed. Save the project to apply it.");
                  }}
                  aria-label={`Remove ${multiple ? `image ${i + 1}` : label}`}
                  className={`${smallButton} text-secondary`}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {kind === "file" && items.length > 0 && (
        <p className="mt-2 text-sm break-all">
          Current file:{" "}
          <a href={items[0]} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
            {decodeURIComponent(items[0].split("?")[0].split("/").pop() ?? items[0])}
          </a>{" "}
          <button
            type="button"
            onClick={() => {
              setItems([]);
              onMessage("Removed. Save the project to apply it.");
            }}
            aria-label={`Remove ${label}`}
            className={`${smallButton} text-secondary ml-2`}
          >
            Remove
          </button>
        </p>
      )}

      <div className="mt-2">
        <button type="button" disabled={disabled} onClick={() => picker.current?.click()} className={smallButton}>
          {buttonText}
        </button>
        <input
          ref={picker}
          type="file"
          multiple={multiple}
          hidden
          tabIndex={-1}
          aria-label={`Choose file: ${label}`}
          accept={kind === "image" ? "image/jpeg,image/png,image/webp,image/avif,image/gif" : ".pdf,.pptx"}
          onChange={(e) => {
            const files = [...(e.currentTarget.files ?? [])];
            e.currentTarget.value = "";
            void handleFiles(files);
          }}
        />
      </div>

      <label htmlFor={inputId} className="block text-xs text-on-surface-variant mt-3">
        {multiple ? "Links, one per line (uploads are added here; you can also paste links)" : "Link (filled in by the upload; you can also paste one)"}
      </label>
      {multiple ? (
        <textarea id={inputId} name={name} rows={3} value={value} onChange={(e) => setValue(e.target.value)} className={inputClass} />
      ) : (
        <input id={inputId} name={name} value={value} onChange={(e) => setValue(e.target.value)} className={inputClass} />
      )}
    </fieldset>
  );
}
