"use client";
import React, { useEffect, useState } from "react";
import { getMyOrders } from "@/api/orders.api";
import OrdersList from "../_components/OrdersList/OrdersList";
import { useUser } from "@/context/UserContext";

export default function MyOrders() {
  const { userId } = useUser();
  const [isLoading, setIsLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    async function handleMyOrders() {
      const data = await getMyOrders(userId!);
      console.log(data);
      setOrders(data);
      setIsLoading(false);
    }
    handleMyOrders();
  }, [userId]);
  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loader"></span>
      </div>
    );
  }
  return (
    <>
      <OrdersList orders={orders} />
    </>
  );
}
