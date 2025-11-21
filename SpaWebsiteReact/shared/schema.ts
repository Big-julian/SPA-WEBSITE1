import { z } from "zod";

export const insertBookingSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(1, { message: "Phone number is required" }),
  date: z.string().min(1, { message: "Date is required" }),
  message: z.string().optional(),
});
