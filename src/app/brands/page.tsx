"use client";
import React, { useEffect, useState } from "react";
import { getAllBrands } from "@/api/brands.api";
import Link from 'next/link';
import { brandsType } from "@/types/brands.type";
import InfoCard from "../_components/InfoCard/InfoCard";

export default function Brands() {
  const [isLoading, setIsLoading] = useState(true);
  const [brands, setBrands] = useState([]);
  async function handleAllBrands() {
    const res = await getAllBrands();
    setBrands(res.data);
    setIsLoading(false);
  }

  useEffect(() => {
    handleAllBrands();
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loader"></span>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap justify-center gap-5 p-4 my-8">
        {brands.length > 0 &&
          brands.map((brand: brandsType) => (
            <div key={brand._id} className="w-full md:w-1/2 lg:w-1/4  xl:w-1/5">
            <Link href={`/brands/${brand._id}`} key={brand._id}>
            <InfoCard  name={brand.name} image={brand.image} />
            </Link>
            </div>
          ))}
      </div>
    </>
  );
}
