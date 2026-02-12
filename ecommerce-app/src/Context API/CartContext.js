import { createContext, useContext, useState } from "react";


const CartContext = createContext();


export const CartProvider = ({ children }) => {
const [cart, setCart] = useState([]);


const addToCart = (product) => {
setCart(prev => {
const exist = prev.find(p => p.id === product.id);
if (exist) {
return prev.map(p =>
p.id === product.id ? { ...p, qty: p.qty + 1 } : p
);
}
return [...prev, { ...product, qty: 1 }];
});
};


const updateQty = (id, qty) => {
setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p));
};


const removeItem = id => setCart(prev => prev.filter(p => p.id !== id));


const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);


return (
<CartContext.Provider value={{ cart, addToCart, updateQty, removeItem, total }}>
{children}
</CartContext.Provider>
);
};


export const useCart = () => useContext(CartContext);