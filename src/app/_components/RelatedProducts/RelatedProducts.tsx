"use client"; // لو هتستخدم Swiper على الكلينت لازم تضيف دي

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ProductType } from "@/types/product.type";
import AddCartBtn from "../AddCartBtn/AddCartBtn";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function RelatedProducts({
  relatedProducts,
}: {
  relatedProducts: { data: ProductType[] };
}) {
  return (
    <div className="w-[80%] mx-auto my-6">
      <span className="font-bold text-xl mb-12 block">Related Products</span>
      <Swiper
        spaceBetween={10}
        slidesPerView={1.2}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 15 }, 
          768: { slidesPerView: 3, spaceBetween: 20 }, 
          1024: { slidesPerView: 4, spaceBetween: 25 }, 
          1280: { slidesPerView: 5, spaceBetween: 30 },  
        }}
      >
        {relatedProducts?.data?.length > 0 &&
          relatedProducts.data.map((product: ProductType) => (
            <SwiperSlide key={product._id}>
              <Card className="gap-2">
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
                <AddCartBtn id={product._id} />
              </Card>
            </SwiperSlide>
          ))}
      </Swiper>
    </div>
  );
}
