const express = require("express");
const MenuItem = require("../models/MenuItem");
const router = express.Router();

// GET all items
router.get("/", async (req, res) => {
  try {
    const items = await MenuItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch menu items" });
  }
});

// POST create item
router.post("/", async (req, res) => {
  try {
    const { name, category, price, description, imageUrl, available } = req.body;
    if (!name || !category || price == null) {
      return res.status(400).json({ error: "Name, category, and price are required" });
    }
    const item = await MenuItem.create({ name, category, price, description, imageUrl, available });
    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ error: "Failed to create menu item" });
  }
});

// PUT toggle availability or update
router.put("/:id", async (req, res) => {
  try {
    const updated = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Menu item not found" });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: "Failed to update menu item" });
  }
});

// DELETE item
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await MenuItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Menu item not found" });
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: "Failed to delete menu item" });
  }
});

module.exports = router;
