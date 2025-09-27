"use client";
import React, { useState } from "react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  forgetPasswordSchema,
  forgetPasswordSchemaType,
} from "@/schema/user.schema";
import { resetPassword } from "@/api/user.api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [disabled, setDisabled] = useState(false);
  const form = useForm({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(forgetPasswordSchema),
  });
  async function handleForgotPassword(value: forgetPasswordSchemaType) {
    try {
      const res = await resetPassword(value);
      if (res.statusMsg === "success") {
        toast.success(res.message, {
          position: "top-center",
          duration: 6000,
        });
        setDisabled(true);
        form.reset();
        router.push("/verify-code");
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message, {
          position: "top-center",
          duration: 6000,
        });
      } else {
        toast.error("Something went wrong", {
          position: "top-center",
          duration: 6000,
        });
      }
      setDisabled(true);
    }
  }

  return (
    <>
      <div className="w-[80%] mx-auto my-20 p-10 border border-gray-200 rounded-lg shadow-lg">
        <span className="text-center text-2xl font-bold block ">
          Resend Email Verification
        </span>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleForgotPassword)}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              disabled={disabled}
              className="w-full  bg-emerald-600 hover:bg-emerald-800 cursor-pointer disabled:grayscale-400 mt-6"
            >
              Send OTP Code
            </Button>
          </form>
        </Form>
      </div>
    </>
  );
}
