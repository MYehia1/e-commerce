import { brandsType } from "@/types/brands.type";
import Image from "next/image";
import React from "react";

export default function ItemDetails({ data }: { data: brandsType }) {
  return (
    <>
        <div
          className="
          border border-gray-200 rounded-2xl shadow-md 
          hover:shadow-xl transition-all duration-300
          overflow-hidden bg-white
        "
        >
          <div className="bg-gradient-to-r from-emerald-500 to-teal-400 p-6 flex justify-center">
            <Image
              src={data.image}
              alt={data.name}
              width={500}
              height={500}
              className="object-contain bg-white p-4 rounded-xl shadow-md"
            />
          </div>

          <div className="p-6 text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              {data.name}
            </h1>
            <p className="text-gray-500">Slug: {data.slug}</p>
          </div>
        </div>
      
    </>
  );
}
