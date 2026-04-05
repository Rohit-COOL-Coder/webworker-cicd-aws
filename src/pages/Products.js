import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

async function fetchProduct() {
  let res = await fetch("https://dummyjson.com/products");
  let data = await res.json();

  return data.products;
}
function Products() {
  let {
    data: products = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProduct,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  if (isLoading) return <>Loading...</>;
  if (isError) return <>Error : {error.message}</>;

  return (
    <div>
      {" "}
      <h1>Products List</h1>
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>₹ {product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Products;
