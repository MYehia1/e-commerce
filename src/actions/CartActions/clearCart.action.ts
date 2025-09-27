"use server"
import getMyToken from "@/utilities/getToken";

export async function clearCart() {
  const token = await getMyToken();
  if (!token) throw new Error("User not logged in");
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
    method: "DELETE",
    headers: {
      token,
    },
  });
  const payload = await res.json();
  return payload;
}
