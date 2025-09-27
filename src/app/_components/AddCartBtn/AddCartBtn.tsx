"use client";
import React, { useContext } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import AddToCart from "@/actions/CartActions/addToCart.action";
import { CartContext } from "@/context/CartContext";

export default function AddCartBtn({ id }: { id: string }) {
  const { numOfCartItems, setNumOfCartItems } = useContext(CartContext)!;
  async function handleAddToCart(id: string) {
    const res = await AddToCart(id);
    if (res.status === "success") {
      toast.success("Product added to cart successfully", {
        position: "top-center",
        duration: 4000,
      });
      setNumOfCartItems(numOfCartItems + 1);
    }
    else{
      toast.error(res.message, {
        position: "top-center",
        duration: 4000,
      });
    }
    
  }
  return (
    <>
      <Button
        onClick={() => handleAddToCart(id)}
        className="w-[80%] bg-emerald-600 cursor-pointer hover:bg-emerald-800 mx-auto mt-6"
      >
        Add To Cart
      </Button>
    </>
  );
}
