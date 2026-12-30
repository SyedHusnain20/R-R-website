"use client";

import { useId, useState } from "react";
import { uploadMedia } from "@/lib/client/upload";
import { focusRing, smallButton } from "./styles";

const ACCEPT = "image/jpeg,image/png,image/webp,image/avif,image/gif";

/**
 * Image picker: click or drop a file, see the preview, replace or remove it.
 * The parent holds the link. `onBusy` lets the form block saving mid-upload.
 */
export default function ImageInput({
  label,
  value,
  onChange,
  onBusy,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  onBusy: (busy: boolean) => void;
}) {
  const inputId = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handle(file: File | undefined) {
    if (!file || busy) return;
    if (!ACCEPT.split(",").includes(file.type)) return setError("Choose a JPG, PNG, WebP, AVIF or GIF image.");
    setError("");
    setBusy(true);
    onBusy(true);
    try {
      onChange(await uploadMedia(file, "image"));
    } catch (err) {
      setError(`Upload failed: ${err instanceof Error ? err.message : "unknown error"}`);
    } finally {
      setBusy(false);
      onBusy(false);
    }
  }

  return (
    <div>
      <p className="text-sm">{label}</p>
      <label
        htmlFor={inputId}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void handle(e.dataTransfer.files[0]);
        }}
        className="mt-1 flex flex-col items-center justify-center gap-2 border border-dashed border-outline-variant rounded-sm p-4 text-center text-xs text-on-surface-variant cursor-pointer hover:border-primary focus-within:border-primary"
      >
        {value && (
          // Admin-only preview of a freshly uploaded file.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt={`${label}: preview`} className="max-h-40 w-full object-contain" />
        )}
        <span>{busy ? "Uploading..." : value ? "Click or drop a new image to replace it" : "Click or drop an image here"}</span>
        <input
          id={inputId}
          type="file"
          accept={ACCEPT}
          disabled={busy}
          className={`sr-only ${focusRing}`}
          onChange={(e) => {
            const file = e.currentTarget.files?.[0];
            e.currentTarget.value = "";
            void handle(file);
          }}
        />
      </label>
      {value && (
        <button type="button" disabled={busy} onClick={() => onChange("")} className={`${smallButton} text-secondary mt-2`}>
          Remove image
        </button>
      )}
      <p role="alert" className="text-secondary text-xs mt-1 empty:hidden">{error}</p>
    </div>
  );
}
