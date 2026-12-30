import Image from "next/image";
import { Quote } from "lucide-react";
import { Reveal, RevealItem, RevealStagger } from "@/components/Motion/Reveal";
import { getTestimonials } from "@/lib/content";
import { canOptimizeImage, safeUrl } from "@/lib/media";
import { SAMPLE_REVIEWS } from "./sample-reviews";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "RR";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Customer review section styled in the option-1-globe obsidian/teal/amber language
 * with smooth staggered entrance animations and optional client/org picture.
 */
export default async function Testimonials() {
  const published = await getTestimonials();
  // Sample cards are a local design preview only: visitors must never see them.
  const isSample = published.length === 0 && process.env.NODE_ENV !== "production";
  const testimonials = isSample ? SAMPLE_REVIEWS : published;
  // The header and footer link to #reviews, so keep the anchor.
  if (testimonials.length === 0) return <div id="reviews" />;

  return (
    <section
      id="reviews"
      className="rr-section bg-[#0d1415] border-t border-[#223031]/70 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-56 line-fade-gold opacity-60 pointer-events-none"
      />

      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="rr-h2 text-[#e9efee]">Customer reviews</h2>
        {isSample && (
          <p className="font-mono-custom text-[13px] text-[#fbba6b]">
            Sample preview — add verified reviews in admin
          </p>
        )}
      </Reveal>

      <RevealStagger
        stagger={0.1}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[clamp(14px,1.5vw,24px)] mt-[clamp(36px,4.5vw,64px)]"
      >
        {testimonials.map((t, index) => {
          const imageUrl = safeUrl(t.imageUrl);
          const byline = [t.authorRole, t.company].filter(Boolean).join(" · ");
          const isAmber = index % 2 === 1;

          return (
            <RevealItem key={t.id} className="h-full">
              <figure
                className={`h-full rounded-[8px] border border-[#223031] bg-[#131c1d] p-[clamp(22px,2.2vw,34px)] flex flex-col justify-between gap-8 transition-all duration-300 hover:-translate-y-1 ${
                  isAmber
                    ? "hover:border-[#fbba6b]/50 hover:shadow-xl hover:shadow-black/30"
                    : "hover:border-[#69d8d0]/50 hover:shadow-xl hover:shadow-black/30"
                }`}
              >
                <div className="flex flex-col gap-5">
                  <Quote
                    size={20}
                    strokeWidth={1.6}
                    className={isAmber ? "text-[#fbba6b]" : "text-[#69d8d0]"}
                    aria-hidden="true"
                  />
                  <blockquote className="text-[#e9efee] text-[16px] sm:text-[17px] leading-[1.65] whitespace-pre-line">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="flex items-center gap-3.5 pt-5 border-t border-[#223031]">
                  {imageUrl ? (
                    <div className="relative w-12 h-12 rounded-[6px] overflow-hidden border border-[#223031] bg-[#070b0c] shrink-0">
                      <Image
                        src={imageUrl}
                        alt={`${t.authorName}${t.company ? `, ${t.company}` : ""}`}
                        fill
                        sizes="48px"
                        className="object-cover"
                        unoptimized={!canOptimizeImage(imageUrl)}
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className={`w-12 h-12 rounded-[6px] border font-mono-custom text-[13px] font-medium flex items-center justify-center shrink-0 ${
                        isAmber
                          ? "border-[#fbba6b]/40 bg-[#fbba6b]/10 text-[#fbba6b]"
                          : "border-[#69d8d0]/40 bg-[#69d8d0]/10 text-[#69d8d0]"
                      }`}
                    >
                      {getInitials(t.authorName)}
                    </div>
                  )}

                  <div className="min-w-0">
                    <b className="block font-headline font-semibold text-[18px] leading-[1.3] text-[#e9efee] truncate">
                      {t.authorName}
                    </b>
                    {byline && (
                      <span className="block text-[14px] text-[#a5b3b1] leading-[1.4] truncate">
                        {byline}
                      </span>
                    )}
                  </div>
                </figcaption>
              </figure>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </section>
  );
}
