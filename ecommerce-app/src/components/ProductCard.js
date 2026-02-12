import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";


export default function ProductCard({ product }) {
    const { addToCart } = useCart();


    return (
        <motion.div whileHover={{ scale: 1.05 }} className="card">
            <img src={product.img} alt="" />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add</button>
        </motion.div>
    );
}