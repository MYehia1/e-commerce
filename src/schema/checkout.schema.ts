import * as z from "zod";

export const checkoutSchema = z.object({
  details: z.string().nonempty("Details are required"),
  phone: z
          .string()
          .regex(/^(?:\+20|0)?1[0125][0-9]{8}$/)
          .nonempty("Phone number is required"),
  city: z.string().nonempty("City is required"),
});

export type checkoutSchemaType = z.infer<typeof checkoutSchema>;