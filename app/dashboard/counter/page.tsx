import { CartCounter } from "@/app/shopping-cart";

export const metadata = {
  title: 'Shopping Cart',
  description: 'Unsimple contador'
}

export default function CounterPage() {

  return (
    <>
      <div className="flex flex-col items-center justify-center w-full h-full">
        <span>productos en el carrito</span>
        <CartCounter value={ 20 } />
      </div>
    </>
  );
}