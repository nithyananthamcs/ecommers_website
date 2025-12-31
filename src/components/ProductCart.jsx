import { Link } from "react-router-dom";
import defaultImg from "../assets/react.svg";

export default function ProductCart({ product }) {
  return (
    <div style={styles.card}>
      <img
        src={product.image}
        alt={product.name}
        style={styles.img}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = defaultImg;
        }}
      />

      <h3>{product.name}</h3>
      <p style={styles.price}>₹{product.price}</p>

      <Link to={`/product/${product.id}`} style={styles.btn}>
        View Details
      </Link>
    </div>
  );
}

const styles = {
  card: {
    width: 220,
    padding: 15,
    border: "1px solid #ddd",
    borderRadius: 8,
    textAlign: "center"
  },
  img: {
    width: "100%",
    height: 150,
    objectFit: "cover",
    borderRadius: 8
  },
  price: {
    color: "#444",
    fontWeight: "bold"
  },
  btn: {
    display: "inline-block",
    marginTop: 10,
    padding: "8px 12px",
    background: "#222",
    color: "#fff",
    borderRadius: 5,
    textDecoration: "none"
  }
};