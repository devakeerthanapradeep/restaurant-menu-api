// server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// In-memory menu data (at least 6 items, 3 categories, veg & non-veg)
const menu = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic pizza with tomato, basil and mozzarella."
  },
  {
    id: 2,
    name: "Butter Chicken",
    category: "Main Course",
    price: 420,
    isVegetarian: false,
    description: "Creamy tomato-based curry with tender chicken pieces."
  },
  {
    id: 3,
    name: "Caesar Salad",
    category: "Appetizer",
    price: 220,
    isVegetarian: true,
    description: "Crisp romaine, parmesan, croutons & Caesar dressing."
  },
  {
    id: 4,
    name: "Garlic Bread",
    category: "Appetizer",
    price: 120,
    isVegetarian: true,
    description: "Toasted baguette with garlic butter and herbs."
  },
  {
    id: 5,
    name: "Gulab Jamun",
    category: "Dessert",
    price: 130,
    isVegetarian: true,
    description: "Soft milk dumplings soaked in cardamom syrup."
  },
  {
    id: 6,
    name: "Masala Chai",
    category: "Beverage",
    price: 80,
    isVegetarian: true,
    description: "Spiced Indian tea brewed with milk and masala."
  }
];

// Middleware to serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// GET /menu - return all items
app.get('/menu', (req, res) => {
  res.json(menu);
});

// GET /menu/vegetarian - return veg items
app.get('/menu/vegetarian', (req, res) => {
  const vegItems = menu.filter(item => item.isVegetarian === true);
  res.json(vegItems);
});

// GET /menu/categories - unique categories with itemCount
app.get('/menu/categories', (req, res) => {
  const counts = menu.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
  const categories = Object.keys(counts).map(cat => ({ name: cat, itemCount: counts[cat] }));
  res.json({ categories });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
