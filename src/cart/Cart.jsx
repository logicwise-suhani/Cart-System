import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "./CartSlice";

export default function Cart() {
    const { items, totalAmount } = useSelector(state => state.cart);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Cart</h2>

            {items.map(item => (
                <div key={item.id} className="cart-items">
                    <h4>{item.name}</h4>
                    <p>Qty: {item.qty}</p>
                    <p>Total: ₹{item.totalPrice}</p>

                    <button onClick={() => dispatch(removeFromCart(item.id))}>
                        Remove
                    </button>
                </div>
            ))} 

            <h3>Total Amount: ₹{totalAmount}</h3>
            <button onClick={() => dispatch(clearCart())}>
                Clear Cart
            </button>
        </div>
    );
}