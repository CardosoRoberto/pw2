import ProductList from "@/views/product/list/ProducList";
import { ProductDto } from "@/views/product/Product.types";
import Teste from "@/components/Teste/Teste";
async function Home() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}/product`);
    const products: ProductDto[] = await res.json();
    return <Teste>
            <ProductList products={products} />
    </Teste>
    return <ProductList products={products} />
}
export default Home
