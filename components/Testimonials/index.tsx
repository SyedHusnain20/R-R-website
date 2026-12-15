import { Quote } from "lucide-react";
import { getTestimonials } from "@/lib/content";

/** Client quotes from the admin panel. Renders nothing until at least one is published. */
export default async function Testimonials() {
  const testimonials = await getTestimonials();
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-20 sm:py-24 px-5 md:px-8 lg:px-[64px] max-w-[1280px] mx-auto">
      <h6 className="font-mono-custom text-xs text-secondary uppercase mb-2 tracking-widest font-semibold">
        Client Feedback
      </h6>
      <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl uppercase mb-12 font-bold tracking-tight">
        What Clients Say
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t) => {
          const byline = [t.authorRole, t.company].filter(Boolean).join(", ");
          return (
            <figure key={t.id} className="glass-card p-8 rounded-md flex flex-col">
              <Quote className="text-primary w-6 h-6 mb-4 shrink-0" aria-hidden="true" />
              <blockquote className="text-on-surface font-body text-sm sm:text-base leading-relaxed whitespace-pre-line flex-1">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-outline-variant/30">
                <span className="block font-headline text-sm uppercase font-bold text-on-surface">{t.authorName}</span>
                {byline && (
                  <span className="block font-mono-custom text-xs text-primary tracking-wider mt-1">{byline}</span>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
