"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { jwtDecode } from "jwt-decode";
import { DecodedToken } from "@/types/user.type";

type UserContextType = {
  userId: string | null;
};

const UserContext = createContext<UserContextType>({ userId: null });

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const { data: session } = useSession();
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    if (session?.token) {
      const decoded = jwtDecode<DecodedToken>(session.token);
      setUserId(decoded?.id || null);
    }
  }, [session]);

  return (
    <UserContext.Provider value={{ userId }}>{children}</UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
