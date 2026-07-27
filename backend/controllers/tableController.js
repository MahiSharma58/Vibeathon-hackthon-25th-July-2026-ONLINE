const Table = require('../models/Table');

// Get all tables
exports.getAllTables = async (req, res) => {
  try {
    const tables = await Table.find().sort({ id: 1 });
    res.json(tables);
  } catch (error) {
    console.error('Get tables error:', error);
    res.status(500).json({ error: 'Failed to fetch tables' });
  }
};

// Get table by ID
exports.getTableById = async (req, res) => {
  try {
    const { tableId } = req.params;
    const table = await Table.findOne({ id: Number(tableId) });
    
    if (!table) {
      return res.status(404).json({ error: 'Table not found' });
    }

    res.json(table);
  } catch (error) {
    console.error('Get table error:', error);
    res.status(500).json({ error: 'Failed to fetch table' });
  }
};

// Update table
exports.updateTable = async (req, res) => {
  try {
    const { tableId } = req.params;
    const updates = req.body;
    
    const table = await Table.findOne({ id: Number(tableId) });
    
    if (!table) {
      return res.status(404).json({ error: 'Table not found' });
    }

    Object.assign(table, updates);
    table.updatedAt = Date.now();
    await table.save();

    res.json(table);
  } catch (error) {
    console.error('Update table error:', error);
    res.status(500).json({ error: 'Failed to update table' });
  }
};

// Generate QR code for table
exports.generateQRCode = async (req, res) => {
  try {
    const { tableId } = req.params;
    
    const table = await Table.findOne({ id: Number(tableId) });
    
    if (!table) {
      return res.status(404).json({ error: 'Table not found' });
    }

    // Generate QR code data (table-specific URL)
    const qrData = `intellidine://table/${tableId}`;
    table.qrCode = qrData;
    await table.save();

    res.json({
      tableId: table.id,
      qrData: table.qrCode,
      qrUrl: `/api/tables/${tableId}/qrcode`
    });
  } catch (error) {
    console.error('Generate QR code error:', error);
    res.status(500).json({ error: 'Failed to generate QR code' });
  }
};

// Get table statistics
exports.getTableStats = async (req, res) => {
  try {
    const totalTables = await Table.countDocuments();
    const occupiedTables = await Table.countDocuments({ status: 'occupied' });
    const freeTables = await Table.countDocuments({ status: 'free' });
    const waitingTables = await Table.countDocuments({ status: 'waiting' });
    const cleaningTables = await Table.countDocuments({ status: 'cleaning' });

    res.json({
      totalTables,
      occupiedTables,
      freeTables,
      waitingTables,
      cleaningTables,
      occupancyRate: totalTables > 0 ? Math.round((occupiedTables / totalTables) * 100) : 0
    });
  } catch (error) {
    console.error('Get table stats error:', error);
    res.status(500).json({ error: 'Failed to fetch table statistics' });
  }
};

// Initialize tables (for setup)
exports.initializeTables = async (req, res) => {
  try {
    const tables = [];
    const waiters = ['Meera R.', 'Arjun K.', 'Priya S.'];
    
    for (let i = 1; i <= 15; i++) {
      const waiter = waiters[i % 3];
      const existingTable = await Table.findOne({ id: i });
      
      if (!existingTable) {
        const table = await Table.create({
          id: i,
          status: 'free',
          guests: 0,
          waiter
        });
        tables.push(table);
      } else {
        tables.push(existingTable);
      }
    }

    res.json({
      success: true,
      message: 'Tables initialized successfully',
      tables
    });
  } catch (error) {
    console.error('Initialize tables error:', error);
    res.status(500).json({ error: 'Failed to initialize tables' });
  }
};
