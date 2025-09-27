"use client";

import Link from "next/link";
import { useContext } from "react";
import { useSession, signOut } from "next-auth/react";
import { CartContext } from "@/context/CartContext";
import avatar from "../../../../public/default-avatar.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Heart } from "lucide-react";

export default function Navbar() {
  const context = useContext(CartContext);
  const { data: session } = useSession();
  if (!context) return null;
  const { numOfCartItems } = context;

  function handleSignOut() {
    signOut({ callbackUrl: "/login" });
  }

  return (
    <nav className="bg-white border-gray-300 dark:bg-gray-900 sticky top-0 z-50 shadow-md">
      <div className="max-w-screen-2xl flex flex-wrap items-center justify-between mx-auto p-4 ">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <i className="fa-solid fa-cart-shopping text-emerald-600 text-2xl"></i>
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            Fresh Cart
          </span>
        </Link>

        {/* Right side (user/cart/sign in/out) */}
        <div className="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          {!session ? (
            <ul className="flex flex-col gap-2 font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
              <li>
                <Link
                  href="/register"
                  className="block py-2 px-3 text-gray-900 rounded-sm md:hover:text-emerald-700 md:p-0 dark:text-white md:dark:hover:text-emerald-500"
                >
                  Register
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="block py-2 px-3 text-gray-900 rounded-sm md:hover:text-emerald-700 md:p-0 dark:text-white md:dark:hover:text-emerald-500"
                >
                  Login
                </Link>
              </li>
            </ul>
          ) : (
            <div className="flex items-center gap-6">
              <Link
                href="/wishlist"
                className="block py-2 px-3 text-gray-900 rounded-sm md:hover:text-emerald-700 md:p-0 dark:text-white md:dark:hover:text-emerald-500"
              >
                <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-[#e7f3ef] text-[#0d1b17] gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
                  <Heart className="hover:text-emerald-700" />
                </button>
              </Link>

              {/* Cart */}
              <Link href="/cart" className="relative ">
                <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-[#e7f3ef] text-[#0d1b17] gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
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
                    className="lucide lucide-shopping-cart-icon lucide-shopping-cart hover:text-emerald-700"
                  >
                    <circle cx="8" cy="21" r="1" />
                    <circle cx="19" cy="21" r="1" />
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                  </svg>
                  <span className="absolute -top-2 -right-2 text-white bg-emerald-600 rounded-full px-1 text-xs size-5 flex items-center justify-center">
                    {numOfCartItems}
                  </span>
                </button>
              </Link>

              {/* User Profile Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative rounded-full flex items-center gap-2 cursor-pointer focus-visible:ring-0 "
                  >
                    <Image
                      src={avatar}
                      width={32}
                      height={32}
                      alt="profile"
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="hidden md:inline">
                      {session?.user?.name}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel>User Profile</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer" asChild>
                    <Link href="/myorders">My Orders</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={handleSignOut}
                  >
                    <svg
                      xmlns="http:www.w3.org/2000/svg"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-log-out "
                    >
                      <path d="m16 17 5-5-5-5" />
                      <path d="M21 12H9" />
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    </svg>
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

          {/* Mobile toggle button */}
          <button
            data-collapse-toggle="navbar-user"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="navbar-user"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http:www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>

        {/* Links */}
        <div
          className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
          id="navbar-user"
        >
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
      </div>
    </nav>
  );
}
