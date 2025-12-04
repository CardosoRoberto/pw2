import "./globals.css";
import type { Metadata } from "next";


//import { Navbar } from "flowbite-react";
import { NavBar } from "@/components/NavBar/NavBar";
import CounterProvider from "@/providers/CounterProvider/CounterProvider";
import AuthProvider from "@/providers/CounterProvider/AuthProvider/AuthProvider";
import CartProvider from "@/providers/CounterProvider/CartProvider/CartProvider";

export const metadata: Metadata = {
  title: "Minha Loja",
  description: "Loja de produtos variados",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      
      <body >
        <AuthProvider>
        <CounterProvider>
          <CartProvider>
         <NavBar/> 
         <div className="container mx-auto">{children}</div> 
          </CartProvider>
        </CounterProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
