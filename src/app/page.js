import Image from "next/image";
import Products from "@/Components/Products";
import Cart from "@/Components/Cart";

export default function Home() {
  return (
    <>
      <Cart/>
   <Products/>
   </>
  );
}
