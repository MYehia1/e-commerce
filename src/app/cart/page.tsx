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
          <div className="lg:w-2/3 w-full">
            <div className="flex items-center justify-between ">
              <p className="text-2xl font-bold text-center my-8 text-gray-600">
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
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" className="px-16 py-3">
                      <span className="sr-only">Image</span>
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Product
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Qty
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Price
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems?.map((product: CartProduct) => (
                    <tr
                      key={product._id}
                      className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                      <td className="p-4">
                        <Link
                          className="inline-block"
                          href={`/products/${product.product._id}`}
                        >
                          <Image
                            width={250}
                            height={250}
                            src={product.product.imageCover}
                            className="w-16 md:w-32 max-w-full max-h-full"
                            alt={product.product.title}
                          />
                        </Link>
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        <Link href={`/products/${product.product._id}`}>
                          {product.product.title}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <button
                            disabled={updateDisable}
                            onClick={() =>
                              handleUpdateCart(
                                product.product._id,
                                `${product.count - 1}`,
                                "minus"
                              )
                            }
                            className="inline-flex cursor-pointer items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700 disabled:cursor-not-allowed "
                            type="button"
                          >
                            <svg
                              className="w-3 h-3"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 18 2"
                            >
                              <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M1 1h16"
                              />
                            </svg>
                          </button>
                          <div>
                            {product.product._id === currentId ? (
                              loadingUpdate ? (
                                <div role="status">
                                  <svg
                                    aria-hidden="true"
                                    className="inline w-6 h-6 text-gray-200 animate-spin dark:text-gray-600 fill-green-500"
                                    viewBox="0 0 100 101"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                                      fill="currentColor"
                                    />
                                    <path
                                      d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                                      fill="currentFill"
                                    />
                                  </svg>
                                  <span className="sr-only">Loading...</span>
                                </div>
                              ) : (
                                <span>{product.count}</span>
                              )
                            ) : (
                              <span>{product.count}</span>
                            )}
                          </div>
                          <button
                            disabled={updateDisable}
                            onClick={() =>
                              handleUpdateCart(
                                product.product._id,
                                `${product.count + 1}`,
                                "add"
                              )
                            }
                            className="inline-flex cursor-pointer items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700 disabled:cursor-not-allowed"
                            type="button"
                          >
                            <span className="sr-only">Quantity button</span>
                            <svg
                              className="w-3 h-3"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 18 18"
                            >
                              <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 1v16M1 9h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {product.price * product.count} EGP
                      </td>
                      <td className="px-6 py-4">
                        <button
                          disabled={removeDisable}
                          onClick={() => handleRemoveItem(product.product._id)}
                          className="font-medium text-red-600 dark:text-red-500 hover:underline cursor-pointer disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:no-underline"
                        >
                          <i className="fa-solid fa-trash text-xl"></i>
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
