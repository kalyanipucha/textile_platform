import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function Impact() {
  const [metrics, setMetrics] = useState({
    totalDonations: 0,
    totalItems: 0,
    totalCO2Saved: 0,
    totalWaterSaved: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      // Total donations
      const { data: donations, error: donationsError } = await supabase
        .from("donations")
        .select("*");

      if (donationsError) throw donationsError;

      const totalDonations = donations.length;
      const totalItems = donations.reduce((sum, d) => sum + (d.items || 0), 0);

      // Simple environmental impact calculations
      const CO2PerItem = 5; // kg CO2 saved per item (example)
      const waterPerItem = 200; // liters water saved per item (example)

      const totalCO2Saved = totalItems * CO2PerItem;
      const totalWaterSaved = totalItems * waterPerItem;

      setMetrics({ totalDonations, totalItems, totalCO2Saved, totalWaterSaved });
    } catch (err) {
      console.error(err);
      setError("Failed to load impact metrics.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "30px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2>Platform Impact Dashboard</h2>

      {loading && <p>Loading metrics...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>
          <div style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "8px" }}>
            <h3>Total Donations</h3>
            <p>{metrics.totalDonations}</p>
          </div>
          <div style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "8px" }}>
            <h3>Total Items Donated</h3>
            <p>{metrics.totalItems}</p>
          </div>
          <div style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "8px" }}>
            <h3>CO2 Saved (kg)</h3>
            <p>{metrics.totalCO2Saved}</p>
          </div>
          <div style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "8px" }}>
            <h3>Water Saved (liters)</h3>
            <p>{metrics.totalWaterSaved}</p>
          </div>
        </div>
      )}
    </div>
  );
}
