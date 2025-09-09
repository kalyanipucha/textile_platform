import { useState } from "react";

export default function Chatbot() {
  const [userMessage, setUserMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async (e) => {
    e.preventDefault();
    if (!userMessage.trim()) return;

    const message = { sender: "user", text: userMessage };
    setChatHistory((prev) => [...prev, message]);
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();

      if (response.ok) {
        setChatHistory((prev) => [...prev, { sender: "bot", text: data.reply }]);
        setUserMessage("");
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
      <h2>Textile Chatbot</h2>
      <p>Ask any questions about donations, selling, or AI suggestions!</p>

      <div style={{ border: "1px solid #aaa", padding: "10px", height: "300px", overflowY: "auto", marginBottom: "10px" }}>
        {chatHistory.length === 0 && <p style={{ color: "#555" }}>Start the conversation...</p>}
        {chatHistory.map((msg, index) => (
          <div key={index} style={{ margin: "5px 0", textAlign: msg.sender === "user" ? "right" : "left" }}>
            <span style={{ display: "inline-block", padding: "5px 10px", borderRadius: "10px", backgroundColor: msg.sender === "user" ? "#4CAF50" : "#eee", color: msg.sender === "user" ? "#fff" : "#000" }}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}

      <form onSubmit={handleSend} style={{ display: "flex", gap: "5px" }}>
        <input
          style={{ flex: 1, padding: "10px" }}
          placeholder="Type your message..."
          value={userMessage}
          onChange={(e) => setUserMessage(e.target.value)}
        />
        <button type="submit" disabled={loading}>{loading ? "Sending..." : "Send"}</button>
      </form>
    </div>
  );
}
