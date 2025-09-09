import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function Sell() {
  const [name, setName] = useState("");
  const [item, setItem] = useState("");
  const [condition, setCondition] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const { data, error } = await supabase.from("sell_items").insert([
        {
          name,
          item,
          condition,
          quantity: Number(quantity),
          price: Number(price),
          notes,
        },
      ]);

      if (error) {
        setError(error.message);
      } else {
        setSuccess("Item listed for sale successfully!");
        setName(""); setItem(""); setCondition(""); setQuantity(""); setPrice(""); setNotes("");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "30px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2>Sell Your Textile Items</h2>
      <p>Fill the form below to list your items for sale.</p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Item Name (e.g., Shirt, Saree)" value={item} onChange={(e) => setItem(e.target.value)} required />
        <input placeholder="Condition (Good / Old / Damaged)" value={condition} onChange={(e) => setCondition(e.target.value)} required />
        <input type="number" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
        <input type="number" placeholder="Price per item (₹)" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <textarea placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Sell"}
        </button>
      </form>

      {error && <div style={{ marginTop: "20px", color: "red" }}>{error}</div>}
      {success && <div style={{ marginTop: "20px", color: "green" }}>{success}</div>}
    </div>
  );
}
