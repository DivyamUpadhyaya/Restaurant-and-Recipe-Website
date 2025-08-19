const express = require("express");
const Recipe = require("../models/Recipe");
const router = express.Router();

// GET all recipes
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.json(recipes);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
});

// POST create recipe
router.post("/", async (req, res) => {
  try {
    const { title, description, ingredients, instructions, imageUrl } = req.body;
    if (!title || !instructions) {
      return res.status(400).json({ error: "Title and instructions are required" });
    }
    const recipe = await Recipe.create({
      title,
      description,
      ingredients: Array.isArray(ingredients) ? ingredients : (ingredients ? ingredients.split(",").map(s=>s.trim()) : []),
      instructions,
      imageUrl
    });
    res.status(201).json(recipe);
  } catch (e) {
    res.status(500).json({ error: "Failed to create recipe" });
  }
});

// GET single recipe
router.get("/:id", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });
    res.json(recipe);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch recipe" });
  }
});

// PUT update recipe
router.put("/:id", async (req, res) => {
  try {
    const updated = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Recipe not found" });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: "Failed to update recipe" });
  }
});

// DELETE recipe
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Recipe.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Recipe not found" });
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: "Failed to delete recipe" });
  }
});

module.exports = router;
