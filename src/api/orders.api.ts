"use server";


export async function getAllOrders() {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/orders/", {
    method: "GET",
  });
  const { data } = await res.json();
  return data;
}
export async function getMyOrders(userId: string) {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
    {
      method: "GET",
    }
  );
  const payload = await res.json();
  return payload;
}
