import { getRelatedProducts } from "@/actions/ProductsCategoryActions/relatedProduct";
import getSelectedProduct from "@/api/selectedProduct.api";
import ProductDetails from "@/app/_components/ProductDetails/ProductDetails";
import RelatedProducts from "@/app/_components/RelatedProducts/RelatedProducts";
import React from "react";

export default async function SpecificProduct({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const data = await getSelectedProduct(id);
  if (!data) return <span>Something went wrong,please try another product</span>;
  const relatedProducts = await getRelatedProducts(data.category._id);
  return (
    <>
      <ProductDetails data={data} />
      <RelatedProducts relatedProducts={relatedProducts} />
      
    </>
  );
}
