const Complaint = require('../models/Complaint');

// Get all complaints
exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    console.error('Get complaints error:', error);
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
};

// Get complaints by status
exports.getComplaintsByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const complaints = await Complaint.find({ status }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    console.error('Get complaints by status error:', error);
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
};

// Get complaints by table
exports.getComplaintsByTable = async (req, res) => {
  try {
    const { tableId } = req.params;
    const complaints = await Complaint.find({ tableId: Number(tableId) }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    console.error('Get complaints by table error:', error);
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
};

// Create complaint
exports.createComplaint = async (req, res) => {
  try {
    const { customerName, mobile, tableId, orderId, type, description, priority } = req.body;
    
    if (!customerName || !tableId || !type || !description) {
      return res.status(400).json({ error: 'Customer name, table ID, type, and description are required' });
    }

    const complaintId = `cmp-${Date.now().toString().slice(-3)}`;
    
    const complaint = await Complaint.create({
      id: complaintId,
      customerName,
      mobile: mobile || '',
      tableId: Number(tableId),
      orderId: orderId || '',
      type,
      description,
      priority: priority || 'medium',
      status: 'submitted'
    });

    res.status(201).json(complaint);
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({ error: 'Failed to create complaint' });
  }
};

// Update complaint status
exports.updateComplaintStatus = async (req, res) => {
  try {
    const { complaintId } = req.params;
    const { status, managerReply } = req.body;
    
    const complaint = await Complaint.findOne({ id: complaintId });
    
    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    if (status) complaint.status = status;
    if (managerReply) complaint.managerReply = managerReply;
    complaint.updatedAt = Date.now();
    
    await complaint.save();

    res.json(complaint);
  } catch (error) {
    console.error('Update complaint error:', error);
    res.status(500).json({ error: 'Failed to update complaint' });
  }
};

// Get complaint statistics
exports.getComplaintStats = async (req, res) => {
  try {
    const totalComplaints = await Complaint.countDocuments();
    const submitted = await Complaint.countDocuments({ status: 'submitted' });
    const underReview = await Complaint.countDocuments({ status: 'under_review' });
    const inProgress = await Complaint.countDocuments({ status: 'in_progress' });
    const resolved = await Complaint.countDocuments({ status: 'resolved' });

    res.json({
      totalComplaints,
      submitted,
      underReview,
      inProgress,
      resolved,
      pending: submitted + underReview + inProgress
    });
  } catch (error) {
    console.error('Get complaint stats error:', error);
    res.status(500).json({ error: 'Failed to fetch complaint statistics' });
  }
};
