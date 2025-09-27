"use server"
import getMyToken from "@/utilities/getToken";

export async function removeItemFromCart(id: string) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("User not logged in");
  }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
    method: "DELETE",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  const payload = await res.json();
  return payload;
}
