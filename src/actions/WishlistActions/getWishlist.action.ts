"use client";
import { useState, useEffect } from "react";
import { getUserWishlist } from "@/api/wishlist.api";
import { ProductType } from "@/types/product.type";

export function useWishlist() {
  const [wishlistItems, setWishlistItems] = useState<ProductType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  async function getWishlist() {
    try {
      const res = await getUserWishlist();
      if (res.status === "success") {
        setWishlistItems(res.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getWishlist();
  }, []);

  return { wishlistItems, setWishlistItems, isLoading, getWishlist };
}
