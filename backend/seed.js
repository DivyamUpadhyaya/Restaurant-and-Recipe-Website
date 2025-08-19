// Simple seed script to populate sample menu items.
const mongoose = require("mongoose");
const MenuItem = require("./models/MenuItem");
require("dotenv").config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/restaurant_recipes";

async function run() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

  const sample = [
    { name: "Tomato Soup", category: "Starters", price: 120, description: "Fresh tomatoes with herbs." },
    { name: "Paneer Tikka", category: "Starters", price: 250, description: "Marinated paneer grilled." },
    { name: "Veg Biryani", category: "Main Course", price: 320, description: "Aromatic basmati rice with spices." },
    { name: "Chocolate Brownie", category: "Desserts", price: 180, description: "Gooey brownie with nuts." },
    { name: "Lemonade", category: "Drinks", price: 90, description: "Refreshing lemon drink." }
  ];

  await MenuItem.deleteMany({});
  await MenuItem.insertMany(sample);
  console.log("✅ Seeded sample menu items.");
  await mongoose.disconnect();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
