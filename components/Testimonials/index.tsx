import { Quote, Star } from "lucide-react";
import { getTestimonials } from "@/lib/content";
import AnimatedGrid from "@/components/Projects/AnimatedGrid";
import { SAMPLE_REVIEWS } from "./sample-reviews";

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "RR";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const cardAccents = [
  {
    topLine: "from-secondary/80 via-secondary/20 to-transparent",
    hover: "hover:border-secondary/60 glow-secondary",
    avatar: "border-secondary/40 bg-secondary/5 text-secondary",
    byline: "text-secondary",
  },
  {
    topLine: "from-primary/80 via-primary/20 to-transparent",
    hover: "hover:border-primary/60 glow-teal",
    avatar: "border-primary/40 bg-primary/5 text-primary",
    byline: "text-primary",
  },
];

/**
 * Client reviews section styled in R&R's dark teal/gold design language.
 * Displays published quotes from the admin panel; while none are published,
 * renders clearly labeled illustrative sample cards so the section is visible.
 */
export default async function Testimonials() {
  const published = await getTestimonials();
  const isSample = published.length === 0;
  const testimonials = isSample ? SAMPLE_REVIEWS : published;

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 px-5 md:px-8 lg:px-[64px] max-w-[1280px] mx-auto relative overflow-hidden"
    >
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-48 line-fade pointer-events-none" />
      <div className="absolute top-10 right-0 w-56 h-56 circuit-bg opacity-10 pointer-events-none" />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6 relative z-10">
        <div>
          <h6 className="font-mono-custom text-xs text-secondary uppercase mb-2 tracking-widest font-semibold">
            Client Feedback
          </h6>
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl uppercase font-bold tracking-tight border-l-4 border-primary pl-6">
            What Clients Say
          </h2>
        </div>

        {isSample && (
          <div className="flex flex-col items-start md:items-end gap-2 max-w-sm">
            <span className="font-mono-custom text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-sm border border-secondary/30 bg-secondary/5 text-secondary font-semibold">
              Sample Preview
            </span>
            <p className="font-body text-xs text-on-surface-variant md:text-right leading-relaxed">
              Illustrative reviews aligned with our delivery tracks — replace with verified client quotes in the admin panel.
            </p>
          </div>
        )}
      </div>

      <AnimatedGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch gap-6 relative z-10">
        {testimonials.map((t, index) => {
          const accent = cardAccents[index % cardAccents.length];
          const byline = [t.authorRole, t.company].filter(Boolean).join(" · ");

          return (
            <figure
              key={t.id}
              className={`glass-card relative overflow-hidden p-7 sm:p-8 rounded-sm border border-outline-variant/40 flex flex-col justify-between gap-6 transition-all duration-300 ${accent.hover}`}
            >
              <div
                aria-hidden="true"
                className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${accent.topLine}`}
              />

              <div className="flex flex-col gap-5 flex-1">
                <div className="flex items-center justify-between gap-4">
                  <div
                    className="flex items-center gap-1 text-secondary"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={14}
                        className="fill-secondary text-secondary"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="text-primary/40 w-5 h-5 shrink-0" aria-hidden="true" />
                </div>

                <blockquote className="text-on-surface font-body text-sm sm:text-base leading-relaxed whitespace-pre-line flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="pt-5 border-t border-outline-variant/30 flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className={`w-10 h-10 rounded-sm border font-mono-custom text-xs font-semibold flex items-center justify-center shrink-0 ${accent.avatar}`}
                >
                  {getInitials(t.authorName)}
                </div>
                <div className="min-w-0">
                  <span className="block font-headline text-sm uppercase font-bold text-on-surface tracking-tight truncate">
                    {t.authorName}
                  </span>
                  {byline && (
                    <span
                      className={`block font-mono-custom text-[11px] tracking-wider mt-0.5 truncate ${accent.byline}`}
                    >
                      {byline}
                    </span>
                  )}
                </div>
              </figcaption>
            </figure>
          );
        })}
      </AnimatedGrid>
    </section>
  );
}
