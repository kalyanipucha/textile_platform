import { useState } from "react";

export default function AI() {
  const [itemType, setItemType] = useState("");
  const [condition, setCondition] = useState("");
  const [quantity, setQuantity] = useState("");
  const [suggestions, setSuggestions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuggestions("");

    try {
      const response = await fetch("http://localhost:5000/api/ai/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemType, condition, quantity }),
      });

      const data = await response.json();
      if (response.ok) {
        setSuggestions(data.suggestions);
      } else {
        setError(data.error || "Something went wrong!");
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "30px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2>AI Design Suggestions</h2>
      <p>Enter the item details to get creative reuse/recycling suggestions.</p>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          placeholder="Item Type (e.g., shirt)"
          value={itemType}
          onChange={(e) => setItemType(e.target.value)}
          required
        />
        <input
          placeholder="Condition (e.g., good, old)"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Get Suggestions"}
        </button>
      </form>

      {error && (
        <div style={{ marginTop: "20px", color: "red" }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {suggestions && (
        <div style={{ marginTop: "20px" }}>
          <h3>Suggestions:</h3>
          <p>{suggestions}</p>
        </div>
      )}
    </div>
  );
}
