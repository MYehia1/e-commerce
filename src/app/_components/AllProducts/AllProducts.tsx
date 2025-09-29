import { getAllProducts } from '@/api/product.api';
import React from 'react'
import SingleProduct from '../SingleProduct/SingleProduct';
import { ProductType } from '@/types/product.type';

export default async function AllProducts() {
  
    const data = await getAllProducts();
  return (
    <>
      <div className="container w-[80%] mx-auto my-12">
        <div className="flex flex-wrap">
          {data.map((product:ProductType) => (
            <SingleProduct  key={product._id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
