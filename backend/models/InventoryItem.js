const mongoose = require('mongoose');

const inventoryItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  stock: {
    type: Number,
    required: true,
    min: 0
  },
  unit: {
    type: String,
    required: true
  },
  depletion: {
    type: String,
    default: ''
  },
  demand: {
    type: String,
    enum: ['low', 'med', 'high'],
    default: 'med'
  },
  risk: {
    type: String,
    enum: ['low', 'med', 'high', 'critical'],
    default: 'low'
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

inventoryItemSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('InventoryItem', inventoryItemSchema);
