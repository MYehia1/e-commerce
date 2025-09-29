"use client";

import Link from "next/link";
import { useContext, useState } from "react";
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
  const [isOpen, setIsOpen] = useState(false);

  if (!context) return null;
  const { numOfCartItems } = context;

  function handleSignOut() {
    signOut({ callbackUrl: "/login" });
  }

  return (
    <nav className="bg-white border-gray-300 dark:bg-gray-900 sticky top-0 z-50 shadow-md">
      <div className="max-w-screen-2xl flex items-center justify-between mx-auto p-4">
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
        {/* Center Menu */}
        <div
          className="hidden w-full md:flex md:w-auto md:order-1"
          id="navbar-default"
        >
          <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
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
        {/* Right Side */}
        <div className="flex items-center md:order-2 gap-2">
          {!session ? (
            <>
              <div className="hidden md:flex gap-2">
                <Link
                  href="/register"
                  className="px-3 py-1.5 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition text-sm"
                >
                  Register
                </Link>
                <Link
                  href="/login"
                  className="px-3 py-1.5 border border-emerald-600 text-emerald-600 rounded-md hover:bg-emerald-50 transition text-sm"
                >
                  Login
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="hidden md:flex items-center gap-4">
                {/* Wishlist */}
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

                {/* Profile */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="relative rounded-full flex items-center gap-2 cursor-pointer focus-visible:ring-0"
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
                    <DropdownMenuItem asChild>
                      <Link className="cursor-pointer" href="/myorders">
                        My Orders
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="cursor-pointer my-1"
                      onClick={handleSignOut}
                    >
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="flex mt-2 md:hidden items-center gap-2">
                {session && (
                  <span className="md:hidden text-sm font-medium text-gray-700 dark:text-white">
                    Hello, {session.user?.name}
                  </span>
                )}
                <button
                  type="button"
                  className="p-2 w-10 h-10 flex items-center justify-center text-sm text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <svg
                    className="w-5 h-5"
                    xmlns="http://www.w3.org/2000/svg"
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
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col font-medium p-4 border-t border-gray-200 bg-gray-50 dark:bg-gray-800">
          <li>
            <Link href="/" className="block py-2 px-3 hover:text-emerald-600">
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/products"
              className="block py-2 px-3 hover:text-emerald-600"
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              href="/categories"
              className="block py-2 px-3 hover:text-emerald-600"
            >
              Categories
            </Link>
          </li>
          <li>
            <Link
              href="/brands"
              className="block py-2 px-3 hover:text-emerald-600"
            >
              Brands
            </Link>
          </li>

          {!session ? (
            <li className="flex gap-2 mt-4">
              <Link
                href="/register"
                className="flex-1 text-center px-3 py-1.5 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition text-sm"
              >
                Register
              </Link>
              <Link
                href="/login"
                className="flex-1 text-center px-3 py-1.5 border border-emerald-600 text-emerald-600 rounded-md hover:bg-emerald-50 transition text-sm"
              >
                Login
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link
                  href="/wishlist"
                  className="block py-2 px-3 hover:text-emerald-600"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="block py-2 px-3 hover:text-emerald-600"
                >
                  Cart ({numOfCartItems})
                </Link>
              </li>

              <li>
                <button
                  onClick={handleSignOut}
                  className="w-full text-left py-2 px-3 hover:text-red-600"
                >
                  Sign out
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
