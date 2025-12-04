"use client"
import TextInput from "@/components/form/TextInput/TextInput";
import NumberInput from "@/components/form/NumberInput/NumberInput";
import Textarea from "@/components/form/Textarea/Textarea";
import { FormEvent, useState } from "react";
import { Button } from "flowbite-react";
import { useRouter } from "next/navigation";
import productSchema from "../Product.schema";
import { CreateProductDto, ProductDto } from "../Product.types";
import { string } from "joi";
function ProductCreate() {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('0.00');
    const [description, setDescription] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [stock, setStock] = useState(0);
    const router = useRouter()
    const randomNumber = Math.floor(Math.random() * 100);
    const handleSubmit = (e: FormEvent) => {
      e.preventDefault()
      const product: CreateProductDto = {
        name,
        price: parseFloat(price),
        stock,
        description
      }

      const {error} = productSchema.validate(product, {abortEarly: false})
      if (error ) {
        const errorsDetails: Record<string, string> = {}
        console.log(error.details)
        for (const errorDetail of error.details) {
          errorsDetails[errorDetail.path[0]] = errorDetail.message
        }
        console.log(errorsDetails)
        setErrors(errorsDetails)
      }

      fetch(`${process.env.NEXT_PUBLIC_DOCKER_API}/product`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)

      })
      .then((res => res.json()))
      .then(()=>{
        router.push('/')
        console.log('Ok')
      })

    }
  return (
    <>
        <h1 className="text-2xl font-bold mb-2">Criação de Produto</h1>
        <form method="post" onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
            <TextInput 
            value={name}
            onChange={setName}
            error={errors['name']} 
            name="name" 
            label="Nome"
            focus 
             />
            <TextInput 
            value={price} 
            onChange={setPrice}
            error={errors['price']}
            name="price" 
            label="Preço" 
             />
            <NumberInput 
            value={stock} 
            onChange={setStock}
            name="stock" 
            error={errors['stock']}
            label="Estoque" 
            required 
             />
            <Textarea 
            value={description} 
            onChange={setDescription}
            name="description" 
            label="Descrição" 
            required 
             />
             <Button color="cyan" type="submit">Criar Produto</Button>
        </form>
    </>
  );
}

export default ProductCreate;