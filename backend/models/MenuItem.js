const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Starters', 'Mains', 'Desserts', 'Beverages']
  },
  price: {
    type: Number,
    required: true
  },
  spice: {
    type: Number,
    default: 0,
    min: 0,
    max: 3
  },
  veg: {
    type: Boolean,
    default: true
  },
  tags: [{
    type: String
  }],
  allergens: [{
    type: String
  }],
  avail: {
    type: Boolean,
    default: true
  },
  prepMin: {
    type: Number,
    default: 10
  },
  emoji: {
    type: String,
    default: '🍽️'
  },
  ingredients: [{
    type: String
  }],
  diet: {
    type: String,
    default: 'Vegetarian'
  },
  description: {
    type: String,
    default: ''
  },
  imageHint: {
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

menuItemSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
