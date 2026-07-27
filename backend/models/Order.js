const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  qty: {
    type: Number,
    required: true,
    min: 1
  },
  price: {
    type: Number,
    required: true
  }
});

const orderSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  tableId: {
    type: Number,
    required: true
  },
  table: {
    type: Number,
    required: true
  },
  waiter: {
    type: String,
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  mobile: {
    type: String,
    default: ''
  },
  items: [orderItemSchema],
  stage: {
    type: String,
    enum: ['new', 'confirmed', 'preparing', 'ready', 'served', 'completed', 'delayed'],
    default: 'new'
  },
  kitchenStage: {
    type: String,
    default: 'new'
  },
  priority: {
    type: String,
    enum: ['low', 'med', 'high'],
    default: 'med'
  },
  placedMin: {
    type: Number,
    default: 0
  },
  etaMin: {
    type: Number,
    default: 15
  },
  total: {
    type: Number,
    required: true
  },
  source: {
    type: String,
    default: 'customer'
  },
  status: {
    type: String,
    default: 'active'
  },
  note: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

orderSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Order', orderSchema);
