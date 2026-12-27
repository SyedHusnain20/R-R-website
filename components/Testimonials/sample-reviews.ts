import type { Testimonial } from "@/lib/content";

/**
 * Illustrative review cards shown only while no verified client quotes have
 * been published in the admin panel. Generic attributions are used on purpose;
 * replace them with real, permissioned quotes via the admin.
 */
export const SAMPLE_REVIEWS: Testimonial[] = [
  {
    id: "sample-audit-workflow",
    quote:
      "Floor audits used to take days to reconcile across paper sheets. The QR-triggered checks and automated Outlook alerts now put discrepancies in front of the right people the same day.",
    authorName: "Operations Lead",
    authorRole: "Manufacturing Client",
    company: "Sample Review",
  },
  {
    id: "sample-inventory-alerts",
    quote:
      "A scheduled check now keeps an eye on expiry dates and sends our team a clean summary each morning. It quietly removed a recurring manual task nobody had time for.",
    authorName: "Inventory Coordinator",
    authorRole: "Distribution Client",
    company: "Sample Review",
  },
  {
    id: "sample-domain-assistant",
    quote:
      "Our specialists finally have an assistant that answers with references to our own material instead of generic guesses, and it fits into the messaging tool the team already uses.",
    authorName: "Product Lead",
    authorRole: "Domain AI Client",
    company: "Sample Review",
  },
];
