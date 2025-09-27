"use server"

import getMyToken from "@/utilities/getToken"

export async function addToWishlist(id:string) {
    try{
        const token = await getMyToken();
      if (!token) {
        throw new Error("Please login first");
      }
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/wishlist`,
        {
          method: "POST",
          headers: {
            token,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: id,
          }),
        }
      );
      const payload = await res.json();
      return payload;
      }
      catch(err){
        return err
      }
}


export async function getUserWishlist() {
  const token = await getMyToken();
  if (!token) {
    throw new Error("User not logged in");
  }
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/wishlist
`,
    {
      method: "GET",
      headers: {
        token,
        "Content-Type": "application/json",
      },
    }
  );

  const payload = await res.json();
  return payload;
}


export async function removeItemFromWishlist(id: string) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("User not logged in");
  }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`, {
    method: "DELETE",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  const payload = await res.json();
  return payload;
}
