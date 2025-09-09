import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function NGOs() {
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNGOs();
  }, []);

  const fetchNGOs = async () => {
    try {
      const { data, error } = await supabase
        .from("ngos")
        .select("*")
        .order("name", { ascending: true });

      if (error) {
        setError(error.message);
      } else {
        setNgos(data);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch NGOs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto", padding: "20px" }}>
      <h2>Connect with NGOs</h2>
      <p>These NGOs accept textile donations and help distribute to the needy.</p>

      {loading && <p>Loading NGOs...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {ngos.map((ngo) => (
          <li key={ngo.id} style={{ marginBottom: "15px", padding: "10px", border: "1px solid #ccc", borderRadius: "8px" }}>
            <h3>{ngo.name}</h3>
            <p><strong>Contact:</strong> {ngo.contact}</p>
            <p><strong>Email:</strong> {ngo.email}</p>
            {ngo.website && (
              <p>
                <strong>Website:</strong>{" "}
                <a href={ngo.website} target="_blank" rel="noopener noreferrer">{ngo.website}</a>
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
