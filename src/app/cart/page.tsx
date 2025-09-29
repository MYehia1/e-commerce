"use client";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getLoggedUserCart } from "@/actions/CartActions/getUserCart.action";
import updateCartQuantity from "@/actions/CartActions/updataCart.action";
import { removeItemFromCart } from "@/actions/CartActions/removeItem.action";
import { clearCart } from "@/actions/CartActions/clearCart.action";
import { CartContext } from "@/context/CartContext";
import { CartProduct } from "@/types/cart.type";
import Link from "next/link";
import Image from "next/image";
import paypal from "../../../public/paypal-logo.png";
import visa from "../../../public/VISA-logo.png";
import mastercard from "../../../public/Mastercard-logo.webp";

export default function Cart() {
  const [isLoading, setIsLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [removeDisable, setRemoveDisable] = useState(false);
  const [updateDisable, setUpdateDisable] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);
  const [cartId, setCartId] = useState("");
  const { numOfCartItems, setNumOfCartItems } = useContext(CartContext)!;

  const handleGetUserCart = useCallback(async () => {
    try {
      const res = await getLoggedUserCart();
      if (res.status === "success") {
        setCartItems(res.data.products);
        setIsLoading(false);
        setTotalPrice(res.data.totalCartPrice);
        setCartId(res.cartId);
      }
    } catch {
      setIsLoading(false);
    }
  }, []);

  async function handleUpdateCart(id: string, count: string, sign: string) {
    setCurrentId(id);
    setLoadingUpdate(true);
    setUpdateDisable(true);
    setRemoveDisable(true);
    const res = await updateCartQuantity(id, count);
    if (res.status === "success") {
      setCartItems(res.data.products);
      if (sign === "add") {
        setNumOfCartItems(numOfCartItems + 1);
      } else if (sign === "minus") {
        setNumOfCartItems(numOfCartItems + 1);
      }
      toast.success("Cart updated successfully", {
        position: "top-center",
        duration: 4000,
      });
      setUpdateDisable(false);
      setLoadingUpdate(false);
      setRemoveDisable(false);
      handleGetUserCart();
    } else {
      toast.error("Failed to update cart", {
        position: "top-center",
        duration: 4000,
      });
      setUpdateDisable(false);
      setLoadingUpdate(false);
      setRemoveDisable(false);
    }
  }
  async function handleRemoveItem(id: string) {
    setRemoveDisable(true);
    setUpdateDisable(true);
    const res = await removeItemFromCart(id);
    if (res.status === "success") {
      toast.success("Item removed from cart", {
        position: "top-center",
        duration: 4000,
      });
      setCartItems(res.data.products);
      setRemoveDisable(false);
      setUpdateDisable(false);
      let sum = 0;
      res.data.products.forEach((product: CartProduct) => {
        sum += product.count;
      });
      handleGetUserCart();
      setNumOfCartItems(sum);
    } else {
      toast.error("Item cannot be removed from cart", {
        position: "top-center",
        duration: 4000,
      });
      setRemoveDisable(false);
      setUpdateDisable(false);
    }
  }
  async function handleClearCart() {
    const res = await clearCart();
    if (res.message === "success") {
      setCartItems([]);
      toast.success("Cart cleared successfully", {
        position: "top-center",
        duration: 4000,
      });
      setNumOfCartItems(0);
    }
  }

  useEffect(() => {
    handleGetUserCart();
  }, [ handleGetUserCart]);

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loader"></span>
      </div>
    );
  }

  return (
    <>
      {cartItems?.length > 0 ? (
        <div className="container mx-auto my-10 flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3 max-w-full">
            <div className="flex flex-col items-center md:flex-row md:justify-between mb-6">
              <p className="text-2xl md:text-center font-bold text-center my-8 text-gray-600">
                Your Shopping Cart - {cartItems?.length} items
              </p>
              <Button
                className="bg-transparent text-gray-600 hover:bg-red-700 hover:text-white transition-colors duration-400 cursor-pointer"
                onClick={() => handleClearCart()}
              >
                Clear Cart
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-trash"
                >
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                  <path d="M3 6h18" />
                  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </Button>
            </div>

            {/* Cart Table */}
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
              <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead className="hidden md:table-header-group text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th className="px-16 py-3">
                      <span className="sr-only">Image</span>
                    </th>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-6 py-3">Qty</th>
                    <th className="px-6 py-3">Price</th>
                    <th className="px-6 py-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {cartItems?.map((product: CartProduct) => (
                    <tr
                      key={product._id}
                      className="block md:table-row bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 mb-4 md:mb-0 rounded-lg md:rounded-none"
                    >
                      {/* Image */}
                      <td className="block md:table-cell p-4 text-center md:text-left">
                        <Link href={`/products/${product.product._id}`}>
                          <Image
                            width={80}
                            height={80}
                            src={product.product.imageCover}
                            className="mx-auto w-20 h-20 object-cover rounded"
                            alt={product.product.title}
                          />
                        </Link>
                      </td>

                      {/* Product */}
                      <td className="block text-center md:text-left md:table-cell px-6 py-2 font-semibold text-gray-900 dark:text-white">
                        <span className="md:hidden font-medium text-gray-500">
                          Product:
                        </span>
                        {product.product.title}
                      </td>

                      {/* Qty */}
                      <td className="block md:table-cell text-center md:text-left px-6 py-2">
                        <span className="md:hidden font-medium  text-gray-500">
                          Qty:
                        </span>
                        <div className="flex justify-center md:inline-flex items-center md:justify-start gap-2">
                          <button
                            onClick={() =>
                              handleUpdateCart(
                                product.product._id,
                                `${product.count - 1}`,
                                "minus"
                              )
                            }
                            disabled={updateDisable}
                            className="size-8 flex items-center justify-center border rounded-full"
                          >
                            -
                          </button>
                          <span>{product.count}</span>
                          <button
                            onClick={() =>
                              handleUpdateCart(
                                product.product._id,
                                `${product.count + 1}`,
                                "add"
                              )
                            }
                            disabled={updateDisable}
                            className="size-8 flex items-center justify-center border rounded-full"
                          >
                            +
                          </button>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="block md:table-cell text-center md:text-left px-6 py-2 font-semibold text-gray-900 dark:text-white">
                        <span className="md:hidden font-medium text-gray-500">
                          Price:
                        </span>
                        {product.price * product.count} EGP
                      </td>

                      {/* Action */}
                      <td className="block text-right md:table-cell px-6 py-2">
                        <span className="md:hidden font-medium text-gray-500">
                          Remove
                        </span>
                        <button
                          onClick={() => handleRemoveItem(product.product._id)}
                          disabled={removeDisable}
                          className="text-red-600 dark:text-red-500 disabled:text-slate-400"
                        >
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/*  Order Summary*/}
          <div className="w-full lg:w-1/3">
            <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl text-gray-600 font-bold mb-6 border-b border-border-light dark:border-border-dark pb-4 text-text-light dark:text-text-dark">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-subtext-light dark:text-subtext-dark ">
                  <span className="text-gray-600">Subtotal</span>
                  <span>{totalPrice} EGP</span>
                </div>
                <div className="flex justify-between text-subtext-light dark:text-subtext-dark">
                  <span className="text-gray-600">Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-subtext-light dark:text-subtext-dark">
                  <span className="text-gray-600">Taxes</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <hr className="border-border-light dark:border-border-dark mb-6" />

              <div className="flex justify-between font-bold text-xl mb-6 text-text-light dark:text-text-dark">
                <span>Total</span>
                <span>{totalPrice} EGP</span>
              </div>

              {/*  Checkout */}
              <Link href={`/checkout/${cartId}`}>
                <Button className="w-full cursor-pointer bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-800 transition shadow-lg flex items-center justify-center gap-2">
                  Proceed to Checkout
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right"
                  >
                    <path d="M5 12h14" />
                    <path d="m13 18 6-6-6-6" />
                  </svg>
                </Button>
              </Link>

              {/* Icons */}
              <div className="mt-4 text-center">
                <p className="text-xs text-center  text-subtext-light dark:text-subtext-dark">
                  Secure payments with:
                </p>
                <div className="flex justify-evenly items-center space-x-4 mt-2">
                  <Link href={`/checkout/${cartId}`}>
                    <Image
                      alt="Visa"
                      className=" opacity-70 cursor-pointer hover:opacity-100 object-contain size-14"
                      src={visa}
                      width={200}
                      height={50}
                    />
                  </Link>
                  <Link href={`/checkout/${cartId}`}>
                    <Image
                      alt="Mastercard"
                      className="size-10 opacity-70 cursor-pointer hover:opacity-100 object-contain"
                      src={mastercard}
                      width={200}
                      height={100}
                    />
                  </Link>
                  <Link href={`/checkout/${cartId}`}>
                    <Image
                      alt="PayPal"
                      className="h-6 opacity-70 cursor-pointer hover:opacity-100"
                      src={paypal}
                      width={100}
                      height={50}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <span className="h-screen flex justify-center items-center text-2xl font-medium">
          Looks like your cart is empty — time to fill it with amazing deals!
        </span>
      )}
    </>
  );
}
{
}
