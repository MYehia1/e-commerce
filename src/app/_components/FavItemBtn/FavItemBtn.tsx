"use client";
import { useWishlist } from "@/actions/WishlistActions/getWishlist.action";
import { addToWishlist, removeItemFromWishlist } from "@/api/wishlist.api";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { toast } from "sonner";

export default function FavItemBtn({
  id,
  defaultInWishlist = false,
}: {
  id: string;
  defaultInWishlist?: boolean;
}) {
  
  const { wishlistItems, getWishlist } =
    useWishlist();
  const [inWishlist, setInWishlist] = useState(defaultInWishlist);
  async function handleWishlist(id: string) {
    if (inWishlist) {
      setInWishlist(false);
      const existsInWishlist = wishlistItems.some((item) => item.id === id);
      if (!existsInWishlist) {
        toast.error("Item not found in wishlist");
        return;
      }

      try {
        const res = await removeItemFromWishlist(id);
        if (res.status === "success") {
          toast.success("Removed from wishlist", {
            position: "top-right",
            duration: 4000,
          });
        } else {
          throw new Error("Failed to remove");
        }
      } catch {
        getWishlist();
        toast.error("Failed to remove");
      }
    } else {
    try {
      const res = await addToWishlist(id);
      if (res.status === "success") {
        toast.success("Added to wishlist", { position: "top-right", duration: 4000 });
        setInWishlist(true);
        getWishlist();
      } else {
        throw new Error("Failed to add");
      }
    } catch {
      toast.error("Failed to add");
    }
  }
  }
  return (
    <>
      <Button
        onClick={() => handleWishlist(id)}
        className={`mt-6 cursor-pointer size-9 transition-colors duration-300  
        ${
          inWishlist
            ? "bg-green-500 text-white hover:bg-emerald-600"
            : "bg-gray-300 hover:bg-emerald-300 "
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill={inWishlist ? "white" : "gray"}
          stroke={inWishlist ? "white" : "gray"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-heart-icon lucide-heart"
        >
          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        </svg>
      </Button>
    </>
  );
}
