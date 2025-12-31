import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, removeItem } = useContext(CartContext);

  return (
    <div style={{ padding: 20 }}>
      <h1>Your Cart</h1>

      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map((item) => (
        <div key={item.id} style={styles.box}>
          <p>{item.name} - ₹{item.price}</p>
          <button 
            onClick={() => removeItem(item.id)}
            style={styles.btn}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  box: {
    display: "flex",
    justifyContent: "space-between",
    background: "#f5f5f5",
    padding: 10,
    marginTop: 10,
    borderRadius: 5
  },
  btn: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: 5
  }
};