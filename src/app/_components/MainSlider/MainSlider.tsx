"use client";
import React from "react";

import img1 from "../../../../public/minimal-arrangement-beauty-products.jpg";
import img2 from "../../../../public/laptop-near-smartphone-digital-devices-shopping-trolley.jpg";
import img3 from "../../../../public/3d-monsoon-season-sale.jpg";
import img4 from "../../../../public/yellow-model-career-kit-arrangement.jpg";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
export default function MainSlider() {
  return (
    <>
      <div className="w-full mb-4 flex">
        <div className="w-3/4">
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            modules={[Autoplay]}
            autoplay={{ delay: 2000 }}
          >
            <SwiperSlide>
              <Image
                src={img3}
                className="w-full h-[400px] object-cover"
                alt="Image 1"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
                src={img4}
                className="w-full h-[400px] object-cover"
                alt="Image 4"
              />
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="w-1/4">
          <Image src={img1} className="w-full h-[200px] object-cover" alt="Image 2" />
          <Image src={img2} className="w-full h-[200px] object-cover" alt="Image 3" />
        </div>
      </div>
    </>
  );
}
