"use client";
import { Card } from "flowbite-react";
import{memo, useContext, useState} from"react";
import { FaMinus, FaPlus } from "react-icons/fa";
import styles from "../../app/cart/Cart.module.css";  
import { ProductDto } from "../product/Product.types";
import { CounterContext } from "@/providers/CounterProvider/CounterProvider";
import Link from "next/link";
import { CartContext } from "@/providers/CounterProvider/CartProvider/CartProvider";

interface CartItemProps {
  product: ProductDto;


}

function CartItem({ product }: CartItemProps) {
  const {cartProducts, incCartProduct, decCartProduct} = useContext(CartContext)
  const qtdCart = cartProducts[product.id] ?? 0;
  const decreaseCard = () => decCartProduct(product.id);
  const increaseCard = () => incCartProduct(product.id);

  const {count} = useContext(CounterContext);
  return (
    <Card className="max-w-sm ">
      <div className="flex flex-col justify-between h-full">
      <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        <Link href={`product/${product.id}`}>{product.name}</Link>
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        <b>Preço: </b> {product.price}
      </p>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        {product.description}
      </p>
      <p className="flex gap-2">
        <button className={styles.buttonIcon} onClick={decreaseCard} disabled={qtdCart === 0}>
          <FaMinus/>
        </button>
        {qtdCart}
        <button className={styles.buttonIcon} onClick={increaseCard}><FaPlus/></button>
      </p>
      </div>
    </Card>
  );
}
export default memo(CartItem);
