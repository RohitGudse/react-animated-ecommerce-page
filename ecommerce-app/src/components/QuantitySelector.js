export default function QuantitySelector({qty,setQty}){
return (
<div>
<button onClick={()=>setQty(q=>Math.max(1,q-1))}>-</button>
<span>{qty}</span>
<button onClick={()=>setQty(q=>q+1)}>+</button>
</div>
);
}