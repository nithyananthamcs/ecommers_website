export default function Footer() {
  return (
    <footer style={{ background: "#222", color: "#fff", padding: 15, marginTop: 30, textAlign: "center" }}>
      © {new Date().getFullYear()} MyShop – All Rights Reserved
    </footer>
  );
}