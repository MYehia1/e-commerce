"use client";
import React from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { checkoutSchema, checkoutSchemaType } from "@/schema/checkout.schema";
import CreateCashOrder from "@/actions/CheckoutActions/cashOrder.action";
import onlinePayment from "@/actions/CheckoutActions/onlinePayment.action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";


export default function Checkout() {
  const router = useRouter();
  const { id }: { id: string } = useParams();
  const form = useForm<checkoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(checkoutSchema),
  });

  async function handleCheckout(values: checkoutSchemaType) {
    const res = await onlinePayment(id, "", values);
    if (res.status === "success") {
      window.location.href = res.session.url;
    }
  }
  async function handleCashOrder(values: checkoutSchemaType) {
    
    const res = await CreateCashOrder(values, id);
    console.log(res);

    if (res.status === "success") {
      toast.success("Order created successfully", {
        position: "top-center",
        duration: 4000,
      });
      router.push("/myorders");
    }
  }

  return (
    <>
      <div className="w-[80%] mx-auto my-20">
        <h4 className="text-center text-2xl font-bold">Proceed to Checkout</h4>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleCheckout)}>
            {/* Fields */}
            <FormField
              control={form.control}
              name="details"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Details</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input type="tel" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col gap-4 mt-6">
              <Button
                type="submit"
                onClick={form.handleSubmit(handleCheckout)}
                className="w-full bg-blue-600 hover:bg-blue-800"
              >
                Pay Online
              </Button>

              <Button
                type="button"
                onClick={form.handleSubmit(handleCashOrder)}
                className="w-full bg-emerald-600 hover:bg-emerald-800"
              >
                Cash on Delivery
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
}
