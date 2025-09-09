import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "15px 30px", backgroundColor: "#4CAF50", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h1 style={{ margin: 0 }}>Textile Platform</h1>
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link>
        <Link to="/donate" style={{ color: "#fff", textDecoration: "none" }}>Donate</Link>
        <Link to="/sell" style={{ color: "#fff", textDecoration: "none" }}>Sell</Link>
        <Link to="/ai" style={{ color: "#fff", textDecoration: "none" }}>AI Suggestion</Link>
        <Link to="/chatbot" style={{ color: "#fff", textDecoration: "none" }}>Chatbot</Link>
        <Link to="/ngos" style={{ color: "#fff", textDecoration: "none" }}>NGO Connect</Link>
        <Link to="/impact" style={{ color: "#fff", textDecoration: "none" }}>Impact</Link>
      </div>
    </nav>
  );
}
