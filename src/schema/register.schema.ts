import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(25, "Name must be less than 25 characters")
      .nonempty("Name is required"),
    email: z.email("Invalid email address").nonempty("Email is required"),
    password: z
      .string()
      .nonempty("Password is required")
      .min(8, "Password must be at least 8 characters")
      .max(20, "Password must be less than 20 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, , one number and more than 8 characters"
      ),
    rePassword: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, , one number and more than 8 characters"
      )
      .nonempty("Please re-enter your password"),
    phone: z
      .string()
      .regex(/^(?:\+20|0)?1[0125][0-9]{8}$/)
      .nonempty("Phone number is required"),
  })
  .refine((object) => object.password === object.rePassword, {
    path: ["rePassword"],
    error: "Passwords don't match",
  });
export type registerSchemaType = z.infer<typeof registerSchema>;
