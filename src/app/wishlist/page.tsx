"use client";
import React from "react";
import SingleProduct from "../_components/SingleProduct/SingleProduct";
import { ProductType } from "@/types/product.type";
import { useWishlist } from "@/actions/WishlistActions/getWishlist.action";

export default function WishList() {
  const { wishlistItems, isLoading } = useWishlist();
  
  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loader"></span>
      </div>
    );
  }
  return (
    <>
      {wishlistItems.length > 0 ? (
        <div className="flex flex-wrap justify-center w-[80%] mx-auto">
          {wishlistItems.map((product: ProductType) => (
            <SingleProduct
              key={product._id}
              product={product}
              inWishlist={true}
            />
          ))}
        </div>
      ) : (
        <p className="text-center mt-10 text-black">Your wishlist is empty</p>
      )}
    </>
  );
}
