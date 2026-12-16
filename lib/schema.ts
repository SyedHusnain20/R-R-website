import * as z from "zod";
import { isPhone, PROJECT_TYPES } from "@/lib/contact";

// The limits match the constraints on public.contact_messages.
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(200, { message: "Name must be at most 200 characters." }),
  // An email address OR a phone / WhatsApp number (the field is named `email` in the database).
  email: z
    .string()
    .trim()
    .max(320, { message: "Contact must be at most 320 characters." })
    .refine((value) => z.email().safeParse(value).success || isPhone(value), {
      message: "Enter a valid email address or WhatsApp number.",
    }),
  projectType: z.enum(PROJECT_TYPES, {
    error: "Please select a valid project type.",
  }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(5000, { message: "Message must be at most 5000 characters." }),
  // Spam trap: hidden from people, so only bots fill it in.
  hp: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
