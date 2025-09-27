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
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  resetPasswordSchema,
  resetPasswordSchemaType,
} from "@/schema/user.schema";
import { putNewPassword } from "@/api/user.api";
import { getErrorMessage } from "@/actions/ErrorAction/Error.action";

export default function ResetPasswordPage() {
  const [disabled, setDisabled] = useState(false);
  const router = useRouter();
  const form = useForm<resetPasswordSchemaType>({
    defaultValues: {
      email: "",
      newPassword: "",
    },
    resolver: zodResolver(resetPasswordSchema),
  });

  async function handleResetPassword(values: resetPasswordSchemaType) {
    try {
      const res = await putNewPassword(values);
      if (res.token) {
        console.log(res);
        toast.success("Password reset successfully", {
          position: "top-center",
          duration: 6000,
        });
        setDisabled(true);
        router.push("/login");
      }
    } catch (err: unknown) {
      toast.error(getErrorMessage(err), {
        position: "top-center",
        duration: 6000,
      });
    }
  }

  return (
    <>
      <div className="w-[80%] mx-auto my-20">
        <span className="text-center text-2xl font-bold block">
          New Password
        </span>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleResetPassword)}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>

                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button disabled={disabled} className="w-full  bg-emerald-600 hover:bg-emerald-800 cursor-pointer mt-6">
              Confirm your new password
            </Button>
          </form>
        </Form>
      </div>
    </>
  );
}
