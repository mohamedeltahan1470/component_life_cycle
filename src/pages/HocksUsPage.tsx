import { useEffect, useState } from "react";

 interface product {
    id:number ,
    title:string
 }

const HocksUsPage = () => {
    const[products, setProducts] = useState<product[]>([])
   useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetcProducts= async () =>{
        try{
            const response = await fetch("https://dummyjson.com/products", {signal})
            const jsonData = await response.json();
            setProducts(jsonData.products);

    }catch(error){
        console.log(error)
    }
    fetcProducts();
    return () => {
        controller.abort();
    }
}
  },[]);
  return (
   <div>
  <h2>{products.length}</h2>

  {products.length > 0 ? (
    products.map((product) => (
      <p key={product.id}>{product.title}</p>
    ))
  ) : (
    <p>No products found</p>
  )}
</div>
  );
};

export default HocksUsPage;


//IIFE imaduatily invock function expresion