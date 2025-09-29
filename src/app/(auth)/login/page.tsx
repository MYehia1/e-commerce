"use client";
import React from "react";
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
import { loginSchema, loginSchemaType } from "@/schema/login.schema";
import { signIn } from "next-auth/react";
import Link from "next/link";
export default function Login() {
  const form = useForm<loginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  async function handleLogin(values: loginSchemaType) {
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });
    console.log(res);
    if (res?.ok === true) {
      toast.success("Logged In Successfully", {
        position: "top-center",
        duration: 4000,
      });
      window.location.href = "/";
    } else {
      toast.error(res?.error, {
        position: "top-center",
        duration: 4000,
      });
    }
  }

  return (
    <>
      <div className="w-[80%] mx-auto my-20">
        <span className="text-center text-2xl font-bold block">Sign In</span>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleLogin)}>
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
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>

                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
            <Link
              href="/forget-password"
              className="text-sm font-medium text-right block text-primary-600 hover:underline dark:text-primary-500"
            >
              Forgot password?
            </Link>

            <Button className="w-full  bg-emerald-600 hover:bg-emerald-800 cursor-pointer mt-6">
              Login
            </Button>
          </form>
        </Form>
        
      </div>
    </>
  );
}
