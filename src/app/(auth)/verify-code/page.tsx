"use client";
import React, { useState } from "react";


import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { toast } from "sonner";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { verifyCode } from "@/api/user.api";
import { resetCodeSchema, resetCodeSchemaType,  } from '@/schema/user.schema';
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/actions/ErrorAction/Error.action";

export default function VerifyCodePage() {
const router = useRouter();
  const [disabled, setDisabled] = useState(false);
  const form = useForm<resetCodeSchemaType>({
    defaultValues: {
      resetCode: "",
    },
    resolver: zodResolver(resetCodeSchema),
  });
  async function handleVerifyCode(value: resetCodeSchemaType) {
    try {
      const res = await verifyCode(value);
      console.log(res);

      if (res.status === "Success") {
        console.log(res);
        toast.success("OTP verified successfully", {
          position: "top-center",
          duration: 6000,
        });
        setDisabled(true);
        router.push("/reset-password");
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
      <div className="w-[80%] mx-auto my-20 p-10 border border-gray-200 rounded-lg shadow-lg">
        <span className="text-center text-2xl font-bold block ">
          Resend Email Verification
        </span>
        <div className="flex justify-center w-full mt-5">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleVerifyCode)}>
              <FormField
                control={form.control}
                name="resetCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>OTP Code</FormLabel>
                    <FormControl>
                      <Input className="w-full!" {...field} />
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
                Verify your email
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
}
