"use client";
import React, { useEffect, useState } from "react";
import { getAllOrders } from "@/api/orders.api";
import OrdersList from "../_components/OrdersList/OrdersList";

export default function AllOrders() {
  const [isLoading, setIsLoading] = useState(true);
  const [orders, setOrders] = useState([]);

  async function handleAllOrders() {
    const data = await getAllOrders();
    setOrders(data);
    setIsLoading(false);
  }
  useEffect(() => {
    handleAllOrders();
  }, []);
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
