const Order = require('../models/Order');
const Table = require('../models/Table');

// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

// Get orders by table
exports.getOrdersByTable = async (req, res) => {
  try {
    const { tableId } = req.params;
    const orders = await Order.find({ tableId: Number(tableId) }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get orders by table error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

// Get active orders (for kitchen)
exports.getActiveOrders = async (req, res) => {
  try {
    const orders = await Order.find({ 
      stage: { $in: ['new', 'confirmed', 'preparing', 'delayed'] }
    }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get active orders error:', error);
    res.status(500).json({ error: 'Failed to fetch active orders' });
  }
};

// Create new order
exports.createOrder = async (req, res) => {
  try {
    const { tableId, customerName, mobile, items, note, priority } = req.body;
    
    if (!tableId || !items || !items.length) {
      return res.status(400).json({ error: 'Table ID and items are required' });
    }

    // Calculate total
    const total = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    // Get table info for waiter assignment
    const table = await Table.findOne({ id: Number(tableId) });
    const waiter = table ? table.waiter : 'Floor Team';

    // Generate order ID
    const orderId = `K-${Date.now().toString().slice(-4)}`;
    
    const order = await Order.create({
      id: orderId,
      tableId: Number(tableId),
      table: Number(tableId),
      waiter,
      customerName: customerName || 'Guest',
      mobile: mobile || '',
      items,
      total,
      note: note || '',
      priority: priority || 'med',
      stage: 'new',
      kitchenStage: 'new',
      placedMin: 0,
      etaMin: Math.max(8, 10 + items.length * 2)
    });

    // Update table status
    if (table) {
      table.status = 'occupied';
      table.guests = Math.max(table.guests || 0, 2);
      table.since = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      await table.save();
    }

    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
};

// Update order stage
exports.updateOrderStage = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { stage, actor } = req.body;
    
    const order = await Order.findOne({ id: orderId });
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.stage = stage;
    order.kitchenStage = stage === 'confirmed' ? 'new' : stage;
    order.updatedAt = Date.now();
    
    if (stage === 'ready') {
      order.etaMin = 0;
    }
    
    if (stage === 'served' || stage === 'completed') {
      const table = await Table.findOne({ id: order.tableId });
      if (table) {
        table.status = stage === 'completed' ? 'free' : 'cleaning';
        await table.save();
      }
    }

    await order.save();
    res.json(order);
  } catch (error) {
    console.error('Update order stage error:', error);
    res.status(500).json({ error: 'Failed to update order' });
  }
};

// Update order (general)
exports.updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const updates = req.body;
    
    const order = await Order.findOne({ id: orderId });
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    Object.assign(order, updates);
    order.updatedAt = Date.now();
    await order.save();

    res.json(order);
  } catch (error) {
    console.error('Update order error:', error);
    res.status(500).json({ error: 'Failed to update order' });
  }
};

// Get order statistics
exports.getOrderStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const activeOrders = await Order.countDocuments({ stage: { $in: ['new', 'confirmed', 'preparing', 'delayed'] } });
    const completedOrders = await Order.countDocuments({ stage: 'completed' });
    const delayedOrders = await Order.countDocuments({ stage: 'delayed' });
    
    const totalRevenue = await Order.aggregate([
      { $match: { stage: 'completed' } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    res.json({
      totalOrders,
      activeOrders,
      completedOrders,
      delayedOrders,
      totalRevenue: totalRevenue[0]?.total || 0
    });
  } catch (error) {
    console.error('Get order stats error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};
