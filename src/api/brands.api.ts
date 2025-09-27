"use server"

export async function getAllBrands() {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);
  const  payload  = await res.json();

  return payload;
}

export async function getSelectedBrand(id: string) {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`);
  const  payload  = await res.json();

  return payload;
}

