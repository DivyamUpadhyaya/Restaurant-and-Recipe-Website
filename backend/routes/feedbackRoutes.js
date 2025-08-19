const express = require("express");
const Feedback = require("../models/Feedback");
const router = express.Router();

// GET all feedback
router.get("/", async (req, res) => {
  try {
    const items = await Feedback.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch feedback" });
  }
});

// POST new feedback
router.post("/", async (req, res) => {
  try {
    const { name, message, rating } = req.body;
    if (!name || !message || !rating) {
      return res.status(400).json({ error: "Name, message and rating are required" });
    }
    const fb = await Feedback.create({ name, message, rating });
    res.status(201).json(fb);
  } catch (e) {
    res.status(500).json({ error: "Failed to submit feedback" });
  }
});

module.exports = router;
