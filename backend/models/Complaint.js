const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  customerName: {
    type: String,
    required: true
  },
  mobile: {
    type: String,
    default: ''
  },
  tableId: {
    type: Number,
    required: true
  },
  orderId: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    required: true,
    enum: ['Food problem', 'Order problem', 'Long waiting time', 'Table problem', 'Payment problem', 'Service problem', 'Other issue']
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['submitted', 'under_review', 'in_progress', 'resolved'],
    default: 'submitted'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  managerReply: {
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

complaintSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Complaint', complaintSchema);
