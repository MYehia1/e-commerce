import * as z from "zod";

export const forgetPasswordSchema = z.object({
  email: z.string().email("Invalid email address").nonempty("Email is required"),
});

export type forgetPasswordSchemaType = z.infer<typeof forgetPasswordSchema>;


export const resetCodeSchema = z.object({
  resetCode: z
    .string()
    .max(6)
    .nonempty("OTP code is required")
    .regex(/^\d{5,6}$/, "OTP must be 5 or 6 digits"),
});

export type resetCodeSchemaType = z.infer<typeof resetCodeSchema>;

export const resetPasswordSchema   = z.object({
      email: z.email("Invalid email address").nonempty("Email is required"),
      newPassword: z
            .string()
            .nonempty("Password is required")
            .min(8, "Password must be at least 8 characters")
            .max(20, "Password must be less than 20 characters")
            .regex(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
              "Password must contain at least one uppercase letter, one lowercase letter, , one number and more than 8 characters"
            )
});

export type resetPasswordSchemaType = z.infer<typeof resetPasswordSchema>;

