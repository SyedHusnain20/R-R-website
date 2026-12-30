import { getProcessSteps } from "@/lib/content";
import ProcessClient from "./ProcessClient";

/** "How a project runs" horizontal timeline with animated line & node reveals. */
export default async function Process() {
  const steps = await getProcessSteps();
  if (steps.length === 0) return null;
  return <ProcessClient steps={steps} />;
}
