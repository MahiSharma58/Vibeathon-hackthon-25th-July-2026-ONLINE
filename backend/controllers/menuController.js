const MenuItem = require('../models/MenuItem');

// Get all menu items
exports.getAllMenuItems = async (req, res) => {
  try {
    const menuItems = await MenuItem.find().sort({ category: 1, name: 1 });
    res.json(menuItems);
  } catch (error) {
    console.error('Get menu items error:', error);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
};

// Get menu items by category
exports.getMenuByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const menuItems = await MenuItem.find({ category }).sort({ name: 1 });
    res.json(menuItems);
  } catch (error) {
    console.error('Get menu by category error:', error);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
};

// Get menu item by ID
exports.getMenuItemById = async (req, res) => {
  try {
    const { itemId } = req.params;
    const menuItem = await MenuItem.findOne({ id: itemId });
    
    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json(menuItem);
  } catch (error) {
    console.error('Get menu item error:', error);
    res.status(500).json({ error: 'Failed to fetch menu item' });
  }
};

// Create menu item (manager only)
exports.createMenuItem = async (req, res) => {
  try {
    const menuItemData = req.body;
    
    const menuItem = await MenuItem.create(menuItemData);
    
    res.status(201).json(menuItem);
  } catch (error) {
    console.error('Create menu item error:', error);
    res.status(500).json({ error: 'Failed to create menu item' });
  }
};

// Update menu item (manager only)
exports.updateMenuItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const updates = req.body;
    
    const menuItem = await MenuItem.findOne({ id: itemId });
    
    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    Object.assign(menuItem, updates);
    menuItem.updatedAt = Date.now();
    await menuItem.save();

    res.json(menuItem);
  } catch (error) {
    console.error('Update menu item error:', error);
    res.status(500).json({ error: 'Failed to update menu item' });
  }
};

// Delete menu item (manager only)
exports.deleteMenuItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    
    const menuItem = await MenuItem.findOneAndDelete({ id: itemId });
    
    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json({ success: true, message: 'Menu item deleted successfully' });
  } catch (error) {
    console.error('Delete menu item error:', error);
    res.status(500).json({ error: 'Failed to delete menu item' });
  }
};

// Initialize menu with default items
exports.initializeMenu = async (req, res) => {
  try {
    const defaultMenu = [
      { id: "d1", name: "Paneer Tikka Masala", cat: "Mains", price: 340, spice: 2, veg: true, tags: ["Chef's Pick"], allergens: ["Dairy"], avail: true, prepMin: 14, emoji: "🍛" },
      { id: "d2", name: "Butter Chicken", cat: "Mains", price: 420, spice: 1, veg: false, tags: ["Bestseller"], allergens: ["Dairy"], avail: true, prepMin: 16, emoji: "🍗" },
      { id: "d3", name: "Hakka Noodles", cat: "Mains", price: 260, spice: 2, veg: true, tags: [], allergens: ["Gluten", "Soy"], avail: true, prepMin: 11, emoji: "🍜" },
      { id: "d4", name: "Tandoori Prawns", cat: "Starters", price: 480, spice: 3, veg: false, tags: ["Limited"], allergens: ["Shellfish"], avail: false, prepMin: 15, emoji: "🍤" },
      { id: "d5", name: "Crispy Corn Chaat", cat: "Starters", price: 220, spice: 2, veg: true, tags: [], allergens: [], avail: true, prepMin: 9, emoji: "🌽" },
      { id: "d6", name: "Golden Dragon Rolls", cat: "Starters", price: 260, spice: 1, veg: true, tags: ["New"], allergens: ["Gluten"], avail: true, prepMin: 10, emoji: "🥟" },
      { id: "d7", name: "Truffle Mushroom Risotto", cat: "Mains", price: 390, spice: 0, veg: true, tags: ["Chef's Pick"], allergens: ["Dairy"], avail: true, prepMin: 18, emoji: "🍚" },
      { id: "d8", name: "Charcoal Grilled Salmon", cat: "Mains", price: 560, spice: 0, veg: false, tags: [], allergens: ["Fish"], avail: true, prepMin: 19, emoji: "🐟" },
      { id: "d9", name: "Belgian Dark Chocolate Fondant", cat: "Desserts", price: 230, spice: 0, veg: true, tags: ["Bestseller"], allergens: ["Dairy", "Gluten", "Egg"], avail: true, prepMin: 12, emoji: "🍫" },
      { id: "d10", name: "Saffron Kulfi", cat: "Desserts", price: 170, spice: 0, veg: true, tags: [], allergens: ["Dairy", "Nuts"], avail: true, prepMin: 4, emoji: "🍨" },
      { id: "d11", name: "Masala Chai Creme Brulee", cat: "Desserts", price: 210, spice: 0, veg: true, tags: ["New"], allergens: ["Dairy", "Egg"], avail: true, prepMin: 8, emoji: "🍮" },
      { id: "d12", name: "Cold Pressed Watermelon Cooler", cat: "Beverages", price: 140, spice: 0, veg: true, tags: [], allergens: [], avail: true, prepMin: 3, emoji: "🍹" },
      { id: "d13", name: "Virgin Espresso Mojito", cat: "Beverages", price: 180, spice: 0, veg: true, tags: ["New"], allergens: [], avail: true, prepMin: 5, emoji: "🥤" },
      { id: "d14", name: "Sourdough Garlic Bread", cat: "Starters", price: 190, spice: 0, veg: true, tags: [], allergens: ["Gluten"], avail: true, prepMin: 8, emoji: "🥖" },
    ];

    const ingredients = {
      d1: ["Paneer", "Tomato gravy", "Capsicum", "Kasuri methi"],
      d2: ["Chicken", "Butter sauce", "Cream", "Kasuri methi"],
      d3: ["Noodles", "Soy", "Garlic", "Spring onion"],
      d4: ["Prawns", "Tandoori spices", "Yogurt", "Coriander"],
      d5: ["Sweet corn", "Onion", "Chaat masala", "Lime"],
      d6: ["Vegetable rolls", "Chili mayo", "Cabbage", "Sesame"],
      d7: ["Arborio rice", "Mushroom", "Truffle oil", "Parmesan"],
      d8: ["Salmon", "Herbs", "Lemon butter", "Charcoal rub"],
      d9: ["Chocolate", "Cream", "Vanilla", "Berry compote"],
      d10: ["Saffron", "Milk", "Cardamom", "Pistachio"],
      d11: ["Chai spice", "Cream", "Egg", "Caramel"],
      d12: ["Watermelon", "Mint", "Citrus", "Sea salt"],
      d13: ["Espresso", "Mint", "Lime", "Soda"],
      d14: ["Sourdough", "Garlic", "Butter", "Parsley"],
    };

    const createdItems = [];
    
    for (const item of defaultMenu) {
      const existing = await MenuItem.findOne({ id: item.id });
      if (!existing) {
        const menuItem = await MenuItem.create({
          ...item,
          category: item.cat,
          ingredients: ingredients[item.id] || [],
          diet: item.veg ? 'Vegetarian' : 'Non-vegetarian',
          description: item.tags.includes("Chef's Pick") ? "Chef-curated and popular with guests tonight." : (item.tags.includes("Bestseller") ? "One of the restaurant's most-ordered dishes." : "Freshly prepared to order."),
          imageHint: item.emoji
        });
        createdItems.push(menuItem);
      } else {
        createdItems.push(existing);
      }
    }

    res.json({
      success: true,
      message: 'Menu initialized successfully',
      items: createdItems
    });
  } catch (error) {
    console.error('Initialize menu error:', error);
    res.status(500).json({ error: 'Failed to initialize menu' });
  }
};
