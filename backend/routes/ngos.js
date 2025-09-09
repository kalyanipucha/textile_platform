import express from "express";
import { supabase } from "../config/supabase.js";

const router = express.Router();

// Get all NGOs
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase.from("ngos").select("*");
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch NGOs" });
  }
});

export default router;
