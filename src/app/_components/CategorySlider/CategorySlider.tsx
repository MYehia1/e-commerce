import React from "react";
import { getAllCategories } from "@/api/categories.api";
import CategorySwiper from './../CategorySwiper/CategorySwiper';

export default async function CategorySlider() {
  const data = await getAllCategories();

  return (
    <>
      <CategorySwiper data={data} />
    </>
  );
}
