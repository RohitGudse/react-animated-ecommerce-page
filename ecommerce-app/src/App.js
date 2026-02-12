import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CheckoutSummary from "./components/CheckoutSummary";


export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <ProductList />
      <Cart />
      <CheckoutSummary />
    </CartProvider>
  );
}