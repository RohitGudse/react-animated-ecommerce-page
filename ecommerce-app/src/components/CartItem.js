import { useCart } from "../context/CartContext";


export default function CartItem({item}){
const { updateQty, removeItem } = useCart();


return (
<div className="cartItem">
<h4>{item.name}</h4>
<input type="number" value={item.qty} onChange={e=>updateQty(item.id,+e.target.value)} />
<button onClick={()=>removeItem(item.id)}>Remove</button>
</div>
);
}