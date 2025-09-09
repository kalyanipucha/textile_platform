import express from "express";
import OpenAI from "openai";

const router = express.Router();

// OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // .env me rakho
});

// POST /api/chatbot
// Body: { message: "User message" }
router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // OpenAI Chat Completion
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: message }],
      max_tokens: 200,
    });

    const reply = response.choices[0].message.content;

    // Optional: Save chat history in Supabase for analytics
    /*
    await supabase.from("chat_history").insert([
      { user_message: message, bot_reply: reply }
    ]);
    */

    res.json({ reply });
  } catch (error) {
    console.error("Chatbot Error:", error);
    res.status(500).json({ error: "Failed to get response from chatbot" });
  }
});

export default router;
