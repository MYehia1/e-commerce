"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { categoryType } from "@/types/category.type";
import Link from "next/link";

export default function CategorySwiper({ data }:{data:categoryType[]}) {
  return (
    <>
      <Swiper
        spaceBetween={0}
        slidesPerView={7}
        modules={[Autoplay]}
        autoplay={{ delay: 2000 }}
        breakpoints={{
        320: { slidesPerView: 2, spaceBetween: 10 },     
        480: { slidesPerView: 3, spaceBetween: 10 },     
        768: { slidesPerView: 4, spaceBetween: 10 },    
        1024: { slidesPerView: 6, spaceBetween: 10},    
        1280: { slidesPerView: 7, spaceBetween: 10 },    
      }
      }
      >
        {data.map((data:categoryType) => (
          <SwiperSlide key={data._id}>
            <Link href={`/categories/${data._id}`}>
            <Image
              src={data.image}
              className="w-full h-[250px] object-cover"
              alt={data.name}
              width={250}
              height={250}
            />
            <p className="text-center font-bold">{data.name}</p>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
