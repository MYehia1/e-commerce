import { ProductType } from "@/types/product.type";
import Image from "next/image";
import React from "react";
import AddCartBtn from "../AddCartBtn/AddCartBtn";
import FavItemBtn from "../FavItemBtn/FavItemBtn";

export default function ProductDetails({ data }:{data:ProductType}) {
  
  return (
    <>
      <div className="container mt-10 mx-auto w-full lg:w-[80%] flex items-center">
        <div className="w-1/3 ml-2">
          <Image
            src={data.imageCover}
            width={1000}
            height={1000}
            className="object-cover rounded-lg"
            alt={data.title}
          />
        </div>
        <div className="w-2/3 p-4 flex flex-col gap-3">
          <span className="font-medium text-lg">{data.title}</span>
          <span>{data.description}</span>
          <span>{data.category.name}</span>
          <div className="flex justify-between">
            <span>{data.price} EGP</span>
            <span>
              <i className="fas fa-star text-yellow-400"></i>
              {data.ratingsAverage}
            </span>
          </div>
          <div className="w-full flex justify-between items-center ">
            <AddCartBtn id={data._id} />
            <FavItemBtn id={data._id} />
          </div>
        </div>
      </div>
    </>
  );
}
