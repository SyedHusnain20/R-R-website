import { getServices } from "@/lib/content";
import ServicesSection from "./ServicesSection";

/** Server component: reads published services (with image and project link). */
export default async function Services() {
  const services = await getServices();
  return <ServicesSection services={services} />;
}
