import { getProcessSteps, getServices } from "@/lib/content";
import ServicesSection from "./ServicesSection";

/** Server component: reads the services and process steps, the section itself is the animated client part. */
export default async function Services() {
  const [services, steps] = await Promise.all([getServices(), getProcessSteps()]);
  return <ServicesSection services={services} steps={steps} />;
}
