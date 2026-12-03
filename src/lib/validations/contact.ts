import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject should be at least 3 characters.")
    .max(120, "Subject must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(15, "Please share a bit more detail (at least 15 characters).")
    .max(1500, "Message must be 1,500 characters or fewer."),
  // Honeypot field — left empty by real users, often filled by automated bots
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
