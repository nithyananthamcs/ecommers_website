import { products } from "../services/api";
import ProductCart from "../components/ProductCart";

export default function Products() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Products</h1>

      <div style={styles.grid}>
        {products.map((p) => (
          <ProductCart key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: 20,
    marginTop: 20
  }
};