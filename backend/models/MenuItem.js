const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, enum: ["Starters", "Main Course", "Desserts", "Drinks"], required: true },
  price: { type: Number, required: true },
  description: { type: String, trim: true },
  imageUrl: { type: String, trim: true },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("MenuItem", menuItemSchema);
