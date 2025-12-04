"use client";
import ProductCard from "./ProductCard";
import { ProductDto } from "../Product.types";
import { TextInput } from "flowbite-react";
import { useCallback, useEffect, useMemo, useState } from "react";

interface ProductListProps {
  products: ProductDto[];
}

function ProductList({ products }: ProductListProps) {
  const [searchString, setSearchString] = useState('')

  useEffect(() => {
    localStorage.setItem("nome", "valor");
  }, []);

  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products)) {
      return [];
    }
    return products.filter(p => p.name && p.name.toLowerCase().includes(searchString.toLowerCase()));
  },[searchString, products]);

  const funcao = useCallback(() => {

  }, [])

  return (
    <div>
      <div className="flex justify-between mb-2 items-center"> 
        <h1 className="text-2xl font-bold">Lista de Produtos</h1>
        <TextInput onChange={(e)=>setSearchString(e.target.value)} value={searchString} className="w-80" type="text" placeholder="Busca..."/>
      </div>
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)} 
    </div>
    </div>
  );
}

export default ProductList;
