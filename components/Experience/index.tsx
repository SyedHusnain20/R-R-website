import { getExperiences, type Experience as ExperienceEntry } from "@/lib/content";

/**
 * Work history from the admin panel, grouped by person (in the order the
 * people first appear). Renders nothing until at least one entry is published.
 */
export default async function Experience() {
  const entries = await getExperiences();
  if (entries.length === 0) return null;

  const groups = new Map<string, ExperienceEntry[]>();
  for (const entry of entries) {
    groups.set(entry.person, [...(groups.get(entry.person) ?? []), entry]);
  }

  return (
    <section className="px-5 md:px-[64px] max-w-[1280px] mx-auto pb-24">
      <h2 className="font-headline text-2xl sm:text-3xl uppercase mb-12 font-bold tracking-tight">Experience</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[...groups].map(([person, items]) => (
          <div key={person || "team"} className="border border-outline-variant bg-surface-container-low rounded-sm p-8">
            {person && (
              <h3 className="font-headline text-xl uppercase font-bold text-on-surface mb-6">{person}</h3>
            )}
            <ol className="flex flex-col gap-6 border-l border-outline-variant/40 pl-6">
              {items.map((item) => {
                const meta = [item.organization, item.location].filter(Boolean).join(" · ");
                return (
                  <li key={item.id} className="relative">
                    <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
                    {item.period && (
                      <p className="font-mono-custom text-xs text-secondary tracking-wider font-semibold mb-1">{item.period}</p>
                    )}
                    <h4 className="font-headline text-base uppercase font-semibold text-on-surface">{item.role}</h4>
                    <p className="font-mono-custom text-xs text-primary tracking-wider mt-1">{meta}</p>
                    {item.description && (
                      <p className="text-on-surface-variant font-body text-sm leading-relaxed mt-3 whitespace-pre-line">
                        {item.description}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
