import * as z from "zod";

/** Used by both the login form and the server action. */
export const loginSchema = z.object({
  email: z.string().trim().max(254).pipe(z.email("Enter a valid email address")),
  password: z.string().min(1, "Enter your password").max(200, "That password is too long"),
});

export type LoginValues = z.infer<typeof loginSchema>;
