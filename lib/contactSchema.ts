import { z } from "zod";
import { industries, pillars } from "@/content/site";

export const industryOptions = [...industries.map((i) => i.title), "Other"] as const;
export const serviceOptions = pillars.map((p) => p.title);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  company: z.string().trim().min(2, "Please enter your company").max(120),
  email: z.string().trim().email("Please enter a valid email").max(160),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+()\d\s-]*$/, "Use digits, spaces and + only")
    .optional()
    .or(z.literal("")),
  industry: z.string().min(1, "Please choose an industry"),
  service: z.string().min(1, "Please choose a service area"),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(4000),
  // Honeypot: real users leave this empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
