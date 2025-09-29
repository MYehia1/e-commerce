"use client";
import { getAllCategories } from "@/api/categories.api";
import React, { useEffect, useState } from "react";
import InfoCard from "../_components/InfoCard/InfoCard";
import { categoryType } from "@/types/category.type";
import Link from "next/link";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  async function handleAllCategories() {
    const data = await getAllCategories();
    setCategories(data);
    setIsLoading(false);
  }
  useEffect(() => {
    handleAllCategories();
  }, []);

  if(isLoading){
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loader"></span>
      </div>
    );
  }
  return (
    <>
      <div className="flex flex-wrap justify-center gap-5 p-4 my-8">
        {categories.length > 0 &&
          categories.map((category: categoryType) => (
            <div
              key={category._id}
              className="w-full md:w-1/2 lg:w-1/4  xl:w-1/5"
            >
              <Link href={`/categories/${category._id}`}>
                <InfoCard name={category.name} image={category.image} />
              </Link>
            </div>
          ))}
      </div>
    </>
  );
}
