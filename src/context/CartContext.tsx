"use client";
import {
  createContext,
  useEffect,
  useState,
  Dispatch,
  SetStateAction,
  ReactNode,
} from "react";
import { getLoggedUserCart } from "@/actions/CartActions/getUserCart.action";

type CartContextType = {
  numOfCartItems: number;
  setNumOfCartItems: Dispatch<SetStateAction<number>>;
};

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);

type CartContextProviderProps = {
  children: ReactNode;
};

export function CartContextProvider({ children }: CartContextProviderProps) {
  const [numOfCartItems, setNumOfCartItems] = useState<number>(0);
  
  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();

      if (res.status === "success") {
        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });
        setNumOfCartItems(sum);
      }
    } catch {
      console.log("Login first");
    }
  }
  
  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numOfCartItems, setNumOfCartItems }}>
      {children}
    </CartContext.Provider>
  );
}
