import { useCart } from "../context/CartContext";


export default function CheckoutSummary(){
const { total } = useCart();
return <h2>Total: ₹{total}</h2>;
}