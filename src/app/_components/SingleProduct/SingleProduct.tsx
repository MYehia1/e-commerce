import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { ProductType } from "@/types/product.type";
import AddCartBtn from "../AddCartBtn/AddCartBtn";
import FavItemBtn from "../FavItemBtn/FavItemBtn";

export default function SingleProduct({
  product,
  inWishlist = false,
}: {
  product: ProductType;
  inWishlist?: boolean;
}) {
  return (
    <>
      <div className="w-full md:1/2 lg:1/4  xl:w-1/5">
        <div className="p-4 ">
          <Card className="gap-2 ">
            <Link href={`/products/${product._id}`}>
              <CardHeader>
                <CardTitle>
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    width={500}
                    height={500}
                  />
                </CardTitle>
                <CardDescription className="text-emerald-600 my-2">
                  <p>{product.category.name}</p>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-medium line-clamp-1">{product.title}</p>
              </CardContent>
              <CardFooter>
                <div className="w-full flex justify-between">
                  <span>{product.price} EGP</span>
                  <span>
                    <i className="fas fa-star text-yellow-400"></i>
                    {product.ratingsAverage}
                  </span>
                </div>
              </CardFooter>
            </Link>
            <div className="w-full flex justify-between items-center px-2.5">
              <AddCartBtn id={product._id} />
              <FavItemBtn id={product._id} defaultInWishlist={inWishlist} />
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
