import type { Faq } from "@/lib/content";

/** Minimalist FAQ section matching design/option-1-globe.html. */
export default function FAQ({ items }: { items: Faq[] }) {
  if (items.length === 0) return null;

  return (
    <section
      id="faq"
      className="rr-section bg-[#0d1415] grid grid-cols-1 lg:grid-cols-[1fr_1.7fr] gap-9 lg:gap-14 items-start"
    >
      <h2 className="rr-h2 text-[#e9efee]">Questions</h2>

      <div>
        {items.map((faq, idx) => (
          <details
            key={faq.id}
            open={idx === 0}
            className="border-t border-[#34484a] last:border-b"
          >
            <summary className="rr-faq-summary flex justify-between items-center gap-5 min-h-[76px] py-4 font-headline font-semibold text-[19px] sm:text-[21px] leading-[1.3] text-[#e9efee] cursor-pointer list-none hover:text-[#69d8d0] transition-colors">
              <span>{faq.q}</span>
              <span aria-hidden="true" className="rr-faq-plus" />
            </summary>
            <p className="pb-6 max-w-[42em] text-[#a5b3b1] text-[16px] leading-[1.65]">
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
