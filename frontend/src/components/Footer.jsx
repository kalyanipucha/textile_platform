export default function Footer() {
  return (
    <footer style={{ padding: "20px 30px", marginTop: "30px", backgroundColor: "#f1f1f1", textAlign: "center", color: "#555" }}>
      <p>© {new Date().getFullYear()} Textile Waste Management Platform. All rights reserved.</p>
      <p>Made with ♻️ to reduce textile waste and save the environment.</p>
    </footer>
  );
}
