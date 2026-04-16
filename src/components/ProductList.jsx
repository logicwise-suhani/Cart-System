import { useDispatch } from "react-redux";
import { addToCart } from "../cart/CartSlice";

const products = [
  { id: 1, name: "Shirt", price: 500 },
  { id: 2, name: "Shoes", price: 1500 },
];

export default function ProductList() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Products</h2>
      {products.map(p => (
        <div key={p.id} className="products">
          <h4>{p.name}</h4>
          <p>₹{p.price}</p>
          <button onClick={() => dispatch(addToCart(p))}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}