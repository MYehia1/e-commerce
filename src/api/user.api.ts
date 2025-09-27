"use server"
import { forgetPasswordSchemaType, resetCodeSchemaType, resetPasswordSchemaType,  } from "@/schema/user.schema";


export async function resetPassword(value: forgetPasswordSchemaType) {
    
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: value.email,
      }),
    }
  );
  const payload = await res.json();
   if (!res.ok) {
     throw new Error(payload.message || "Something went wrong");
   }
  return payload
}

export async function verifyCode(value: resetCodeSchemaType) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        resetCode: value.resetCode,
      }),
    }
  );
  const payload = await res.json();
  if (!res.ok) {
    throw new Error(payload.message || "Something went wrong");
  }
  return payload;
}

export async function putNewPassword(values: resetPasswordSchemaType) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/auth/resetPassword`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: values.email,
        newPassword: values.newPassword,
      }),
    }
  );
  const payload = await res.json();
  
  return payload;
}

