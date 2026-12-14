"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { canOptimizeImage } from "@/lib/media";

/**
 * Responsive image grid with a lightbox. The native <dialog> element handles
 * focus trapping and the Escape key.
 */
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const open = (index: number) => {
    setActive(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (by: number) =>
    setActive((i) => (i === null ? i : (i + by + images.length) % images.length));

  const buttonClass =
    "p-3 rounded-sm border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary cursor-pointer";

  return (
    <>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((src, i) => (
          <li key={`${src}-${i}`}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Enlarge image ${i + 1} of ${images.length}`}
              className="relative block w-full aspect-video overflow-hidden border border-outline-variant bg-surface-container-lowest rounded-sm cursor-zoom-in hover:border-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Image
                src={src}
                alt={`${title}: screenshot ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                className="object-cover"
                unoptimized={!canOptimizeImage(src)}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${title} gallery`}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-auto w-[min(1100px,94vw)] bg-transparent p-0 text-on-surface backdrop:bg-black/90"
      >
        {active !== null && (
          <div className="flex flex-col gap-3">
            <button type="button" onClick={close} aria-label="Close" className={`${buttonClass} self-end`}>
              <X size={18} aria-hidden="true" />
            </button>
            <div className="relative w-full h-[65vh]">
              <Image
                src={images[active]}
                alt={`${title}: screenshot ${active + 1}`}
                fill
                sizes="94vw"
                className="object-contain"
                unoptimized={!canOptimizeImage(images[active])}
              />
            </div>
            {images.length > 1 && (
              <div className="flex items-center justify-center gap-4">
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={buttonClass}>
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span className="font-mono-custom text-xs" aria-live="polite">
                  {active + 1} / {images.length}
                </span>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className={buttonClass}>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
