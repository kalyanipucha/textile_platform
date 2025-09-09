import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function Donate() {
  const [name, setName] = useState("");
  const [fabric, setFabric] = useState("");
  const [condition, setCondition] = useState("");
  const [items, setItems] = useState("");
  const [quota, setQuota] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    // Validate quota selection
    if (!["Army", "Farmers", "Bidi Workers"].includes(quota)) {
      setError("Please select a valid quota (Army / Farmers / Bidi Workers).");
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.from("donations").insert([
        { name, fabric, condition, items: Number(items), quota, notes },
      ]);

      if (error) {
        setError(error.message);
      } else {
        setSuccess("Donation submitted successfully! Thank you 🙏");
        // Reset form
        setName(""); setFabric(""); setCondition(""); setItems(""); setQuota(""); setNotes("");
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
      <h2>Donate Your Textile</h2>
      <p>Fill the form below to donate your fabrics for reuse/recycling.</p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Fabric Type (e.g., Cotton, Silk)" value={fabric} onChange={(e) => setFabric(e.target.value)} required />
        <input placeholder="Condition (Good / Old / Damaged)" value={condition} onChange={(e) => setCondition(e.target.value)} required />
        <input type="number" placeholder="Number of Items" value={items} onChange={(e) => setItems(e.target.value)} required />
        
        <select value={quota} onChange={(e) => setQuota(e.target.value)} required>
          <option value="">-- Select Quota --</option>
          <option value="Army">Army</option>
          <option value="Farmers">Farmers</option>
          <option value="Bidi Workers">Bidi Workers</option>
        </select>

        <textarea placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Donate"}
        </button>
      </form>

      {error && <div style={{ marginTop: "20px", color: "red" }}>{error}</div>}
      {success && <div style={{ marginTop: "20px", color: "green" }}>{success}</div>}
    </div>
  );
}
