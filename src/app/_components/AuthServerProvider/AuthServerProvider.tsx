"use client"
import { SessionProvider } from "next-auth/react";
import React from "react";

export default function AuthServerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SessionProvider>{children}</SessionProvider>
    </>
  );
}
