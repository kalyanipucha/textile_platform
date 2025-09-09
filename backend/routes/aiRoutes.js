// backend/routes/aiRoutes.js
import express from "express";
const router = express.Router();

// AI Suggestion Route
router.post("/suggest", (req, res) => {
  const { itemType, condition, quantity } = req.body;

  if (!itemType || !condition || !quantity) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Simple AI logic (dummy for now, you can later connect OpenAI API)
  let suggestions = "";

  if (condition.toLowerCase() === "good") {
    suggestions = `Reuse the ${quantity} ${itemType}(s) by donating to NGOs or selling online.`;
  } else if (condition.toLowerCase() === "old") {
    suggestions = `Recycle the ${quantity} ${itemType}(s) into cleaning cloths, bags, or art projects.`;
  } else {
    suggestions = `Consider upcycling the ${quantity} ${itemType}(s) into creative DIY projects.`;
  }

  res.json({ suggestions });
});

export default router;
