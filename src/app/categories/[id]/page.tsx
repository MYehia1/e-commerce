import { getSpecificCategory } from '@/api/categories.api';
import ItemDetails from '@/app/_components/ItemsDetails/ItemDetails';
import React from 'react'

export  default async function SpecificBrand({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getSpecificCategory(id);  
  if (!data) return <span>Something went wrong,please try another category</span>;

  return <>
  <div className="max-w-2xl mx-auto mt-10">
  <ItemDetails data={data} />
  </div>
  </>
  };