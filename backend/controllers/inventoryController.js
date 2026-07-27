const InventoryItem = require('../models/InventoryItem');

// Get all inventory items
exports.getAllInventory = async (req, res) => {
  try {
    const inventory = await InventoryItem.find().sort({ name: 1 });
    res.json(inventory);
  } catch (error) {
    console.error('Get inventory error:', error);
    res.status(500).json({ error: 'Failed to fetch inventory' });
  }
};

// Get inventory item by ID
exports.getInventoryItemById = async (req, res) => {
  try {
    const { itemId } = req.params;
    const item = await InventoryItem.findOne({ id: itemId });
    
    if (!item) {
      return res.status(404).json({ error: 'Inventory item not found' });
    }

    res.json(item);
  } catch (error) {
    console.error('Get inventory item error:', error);
    res.status(500).json({ error: 'Failed to fetch inventory item' });
  }
};

// Update inventory stock
exports.updateInventoryStock = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { amount } = req.body;
    
    const item = await InventoryItem.findOne({ id: itemId });
    
    if (!item) {
      return res.status(404).json({ error: 'Inventory item not found' });
    }

    item.stock += amount;
    item.risk = item.stock <= 3 ? 'critical' : (item.stock <= 6 ? 'high' : (item.stock <= 10 ? 'med' : 'low'));
    item.updatedAt = Date.now();
    
    await item.save();

    res.json(item);
  } catch (error) {
    console.error('Update inventory stock error:', error);
    res.status(500).json({ error: 'Failed to update inventory stock' });
  }
};

// Create inventory item
exports.createInventoryItem = async (req, res) => {
  try {
    const itemData = req.body;
    
    const item = await InventoryItem.create(itemData);
    
    res.status(201).json(item);
  } catch (error) {
    console.error('Create inventory item error:', error);
    res.status(500).json({ error: 'Failed to create inventory item' });
  }
};

// Get low stock items
exports.getLowStockItems = async (req, res) => {
  try {
    const items = await InventoryItem.find({ 
      $or: [
        { risk: 'critical' },
        { risk: 'high' }
      ]
    }).sort({ stock: 1 });
    
    res.json(items);
  } catch (error) {
    console.error('Get low stock items error:', error);
    res.status(500).json({ error: 'Failed to fetch low stock items' });
  }
};

// Initialize inventory with default items
exports.initializeInventory = async (req, res) => {
  try {
    const defaultInventory = [
      { id: "i1", name: "Tomatoes", stock: 18, unit: "kg", depletion: "Tonight, 9:40 PM", demand: "high", risk: "low" },
      { id: "i2", name: "Paneer", stock: 6, unit: "kg", depletion: "Tonight, 8:50 PM", demand: "high", risk: "high" },
      { id: "i3", name: "Basmati Rice", stock: 34, unit: "kg", depletion: "Tomorrow, 1:20 PM", demand: "med", risk: "low" },
      { id: "i4", name: "Salmon Fillets", stock: 9, unit: "pcs", depletion: "Tonight, 9:10 PM", demand: "high", risk: "high" },
      { id: "i5", name: "Mozzarella", stock: 4, unit: "kg", depletion: "Tonight, 8:30 PM", demand: "med", risk: "high" },
      { id: "i6", name: "Prawns", stock: 2, unit: "kg", depletion: "Already low", demand: "high", risk: "critical" },
      { id: "i7", name: "Dark Chocolate", stock: 11, unit: "kg", depletion: "Tomorrow, 6:00 PM", demand: "low", risk: "low" },
    ];

    const createdItems = [];
    
    for (const item of defaultInventory) {
      const existing = await InventoryItem.findOne({ id: item.id });
      if (!existing) {
        const inventoryItem = await InventoryItem.create(item);
        createdItems.push(inventoryItem);
      } else {
        createdItems.push(existing);
      }
    }

    res.json({
      success: true,
      message: 'Inventory initialized successfully',
      items: createdItems
    });
  } catch (error) {
    console.error('Initialize inventory error:', error);
    res.status(500).json({ error: 'Failed to initialize inventory' });
  }
};
