import { getProcessSteps } from "@/lib/content";

/** "How a project runs" horizontal timeline matching design/option-1-globe.html. */
export default async function Process() {
  const steps = await getProcessSteps();
  if (steps.length === 0) return null;

  return (
    <section id="process" className="rr-section bg-[#070b0c]">
      <h2 className="rr-h2 text-[#e9efee]">How a project runs</h2>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-11 gap-x-6 mt-[clamp(44px,5vw,84px)]">
        {steps.map((step) => (
          <li key={step.id} className="rr-proc-item">
            <h3 className="rr-h3 text-[#e9efee]">{step.title}</h3>
            <p className="mt-2.5 text-[#a5b3b1] leading-[1.6]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
