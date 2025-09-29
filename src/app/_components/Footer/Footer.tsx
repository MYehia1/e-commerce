import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <>
      <footer className="bg-white w-full  rounded-lg shadow-sm dark:bg-gray-900 mt-4  ">
        <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
          <div className="sm:flex sm:items-center sm:justify-between">
            <Link
              href="/"
              className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
            >
              <i className="fa-solid fa-cart-shopping text-emerald-600 text-2xl"></i>
              <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                Fresh Cart
              </span>
            </Link>
            
            <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
              <li>
                <Link
                  href="/"
                  className="block py-2 px-3 text-gray-900 rounded-sm md:hover:text-emerald-700 md:p-0 dark:text-white md:dark:hover:text-emerald-500"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="block py-2 px-3 text-gray-900 rounded-sm md:hover:text-emerald-700 md:p-0 dark:text-white md:dark:hover:text-emerald-500"
                >
                  Wish List
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="block py-2 px-3 text-gray-900 rounded-sm md:hover:text-emerald-700 md:p-0 dark:text-white md:dark:hover:text-emerald-500"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="block py-2 px-3 text-gray-900 rounded-sm md:hover:text-emerald-700 md:p-0 dark:text-white md:dark:hover:text-emerald-500"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/brands"
                  className="block py-2 px-3 text-gray-900 rounded-sm md:hover:text-emerald-700 md:p-0 dark:text-white md:dark:hover:text-emerald-500"
                >
                  Brands
                </Link>
              </li>
            </ul>
          </div>
          <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />

          
          <span className="block text-sm text-gray-500 text-center dark:text-gray-400">
            © 2025
            <Link
              href="www.linkedin.com/in/mahmoud-yehiaa"
              className="hover:underline ml-1"
            >
              Mahmoud Yehia
            </Link>
            . All Rights Reserved.
          </span>
        </div>
      </footer>
    </>
  );
}

