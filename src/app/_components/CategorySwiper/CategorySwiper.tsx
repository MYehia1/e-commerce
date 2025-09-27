"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { categoryType } from "@/types/category.type";

export default function CategorySwiper({ data }:{data:categoryType[]}) {
  return (
    <>
      <Swiper
        spaceBetween={0}
        slidesPerView={7}
        modules={[Autoplay]}
        autoplay={{ delay: 2000 }}
      >
        {data.map((data:categoryType) => (
          <SwiperSlide key={data._id}>
            <Image
              src={data.image}
              className="w-full h-[250px] object-cover"
              alt={data.name}
              width={250}
              height={250}
            />
            <p className="text-center font-bold">{data.name}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
