"use client";
import CartItem from "./CartItem";
import { ProductDto } from "../product/Product.types";
import { TextInput } from "flowbite-react";
import { useContext, useMemo, useState } from "react";
import { CartContext } from "@/providers/CounterProvider/CartProvider/CartProvider";

interface CartProps {
  products: ProductDto[];
}

function Cart({ products }: CartProps) {
  const {cartProducts} = useContext(CartContext)
  const [searchString, setSearchString] = useState('')
  
  if ( typeof window !== 'undefined') localStorage.setItem("nome", "valor")
  
  const filteredProducts = useMemo(() => products.filter(p => p.name.toLowerCase().includes(searchString.toLowerCase()) && cartProducts[p.id]),[searchString, products, cartProducts]);

  const total = filteredProducts.reduce((acc, product) => {
    const quantity = cartProducts[product.id] || 0;
    return acc + parseFloat(product.price) * quantity;
  }, 0);


  return (
    <div>
      <div className="flex justify-between mb-2 items-center">
        <h1 className="text-2xl font-bold">Lista de Produtos</h1>
        <TextInput onChange={(e)=>setSearchString(e.target.value)} value={searchString} className="w-80" type="text" placeholder="Busca..."/>
      </div>
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredProducts.map(p => <CartItem key={p.id} product={p} />)} 
    </div>
    <div className="mt-2">Total: ${total.toFixed(2)}</div>
    </div>
  );
}

export default Cart;
