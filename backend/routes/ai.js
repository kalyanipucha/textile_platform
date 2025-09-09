import express from "express";
import { supabase } from "../config/supabase.js";
import OpenAI from "openai";

const router = express.Router();

// OpenAI client setup
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // .env me rakho
});

// POST /api/ai/suggest
// Body: { itemType: "shirt", condition: "good", quantity: 10 }
router.post("/suggest", async (req, res) => {
  try {
    const { itemType, condition, quantity } = req.body;

    if (!itemType || !condition || !quantity) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // AI prompt generate
    const prompt = `
      I have ${quantity} ${itemType}(s) in ${condition} condition. 
      Suggest creative ways to reuse or recycle them.
    `;

    // OpenAI API call
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 200,
    });

    const suggestions = response.choices[0].message.content;

    // Optional: Save suggestion in Supabase for analytics
    await supabase.from("ai_suggestions").insert([
      { item_type: itemType, condition, quantity, suggestions },
    ]);

    res.json({ suggestions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
