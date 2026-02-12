import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";


export default function Cart(){
const { cart } = useCart();


return (
<div>
{cart.map(i => <CartItem key={i.id} item={i}/>)}
</div>
);
}