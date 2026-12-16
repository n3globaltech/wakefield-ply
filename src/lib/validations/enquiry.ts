import { z } from "zod";

export const categoryNames = [
  "Plywood",
  "Hardware",
  "Wall Panels",
  "WPC & PVC",
  "Floorings",
  "Laminates",
  "Kitchen Accessories",
  "Door Fittings",
] as const;

const mobileRegex = /^[+\d\s()-]{7,18}$/;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name is too long."),
  mobileNumber: z
    .string()
    .trim()
    .regex(mobileRegex, "Please enter a valid mobile number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .or(z.literal("")),
  companyName: z.string().trim().max(120).optional(),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject.")
    .max(140, "Subject must be under 140 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your requirement (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const quoteFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name is too long."),
  mobileNumber: z
    .string()
    .trim()
    .regex(mobileRegex, "Please enter a valid mobile number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .or(z.literal("")),
  companyName: z.string().trim().max(120).optional(),
  category: z
    .string()
    .trim()
    .min(1, "Please select a product category."),
  productName: z.string().trim().max(160).optional(),
  brand: z.string().trim().max(100).optional(),
  quantity: z.string().trim().max(160).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please describe your project or product requirement (at least 10 characters).")
    .max(2500, "Details must be under 2500 characters."),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm consent so our team can respond to your quote request.",
  }),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const productEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  mobileNumber: z
    .string()
    .trim()
    .regex(mobileRegex, "Please enter a valid mobile number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .or(z.literal("")),
  companyName: z.string().trim().max(120).optional(),
  quantity: z.string().trim().max(160).optional(),
  message: z
    .string()
    .trim()
    .min(6, "Please share a short note about your requirement.")
    .max(2000),
});

export type ProductEnquiryValues = z.infer<typeof productEnquirySchema>;
