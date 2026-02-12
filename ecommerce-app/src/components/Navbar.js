import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";


export default function Navbar() {
    const { cart } = useCart();
    return (
        <motion.nav initial={{ y: -50 }} animate={{ y: 0 }} className="nav">
            <h2>ShopX</h2>
            <div>Cart ({cart.length})</div>
        </motion.nav>
    );
}