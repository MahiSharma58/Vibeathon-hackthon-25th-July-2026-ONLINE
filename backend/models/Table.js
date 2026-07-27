const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  status: {
    type: String,
    enum: ['free', 'occupied', 'waiting', 'cleaning'],
    default: 'free'
  },
  guests: {
    type: Number,
    default: 0
  },
  waiter: {
    type: String,
    default: null
  },
  since: {
    type: String,
    default: null
  },
  qrCode: {
    type: String,
    default: null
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

tableSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Table', tableSchema);
