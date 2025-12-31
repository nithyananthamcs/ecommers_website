import { useParams } from "react-router-dom";
import { products } from "../services/api";
import { CartContext } from "../context/CartContext";
import { useContext } from "react";
import defaultImg from "../assets/react.svg";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const product = products.find((p) => p.id === Number(id));

  return (
    <div style={{ padding: 20 }}>
      <h1>{product?.name}</h1>
      <img
        src={product?.image}
        alt={product?.name}
        style={{ width: 300, borderRadius: 10 }}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = defaultImg;
        }}
      />
      <h2>₹{product?.price}</h2>

      <button
        onClick={() => addToCart(product)}
        style={{ padding: "10px 20px", background: "green", color: "#fff", border: "none", borderRadius: 5 }}
      >
        Add to Cart
      </button>
    </div>
  );
}