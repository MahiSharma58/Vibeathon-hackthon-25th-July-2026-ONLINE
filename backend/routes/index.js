const express = require('express');
const router = express.Router();

// Import controllers
const authController = require('../controllers/authController');
const orderController = require('../controllers/orderController');
const tableController = require('../controllers/tableController');
const menuController = require('../controllers/menuController');
const complaintController = require('../controllers/complaintController');
const inventoryController = require('../controllers/inventoryController');

// Import middleware
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');

// ==================== AUTH ROUTES ====================
router.post('/auth/customer/login', authController.customerLogin);
router.post('/auth/waiter/login', authController.waiterLogin);
router.post('/auth/manager/login', authController.managerLogin);
router.get('/auth/verify', optionalAuth, authController.verifyToken);

// ==================== ORDER ROUTES ====================
// Static routes MUST come before parameterized routes
router.get('/orders/stats', authenticate, orderController.getOrderStats);
router.get('/orders/active', authenticate, orderController.getActiveOrders);
router.get('/orders', authenticate, orderController.getAllOrders);
router.get('/orders/table/:tableId', authenticate, orderController.getOrdersByTable);
router.post('/orders', authenticate, orderController.createOrder);
router.put('/orders/:orderId/stage', authenticate, orderController.updateOrderStage);
router.put('/orders/:orderId', authenticate, orderController.updateOrder);

// ==================== TABLE ROUTES ====================
// Static routes MUST come before parameterized routes
router.get('/tables/stats', authenticate, tableController.getTableStats);
router.get('/tables', authenticate, tableController.getAllTables);
router.get('/tables/:tableId', authenticate, tableController.getTableById);
router.put('/tables/:tableId', authenticate, tableController.updateTable);
router.post('/tables/:tableId/qrcode', authenticate, authorize('manager'), tableController.generateQRCode);
router.post('/tables/initialize', authenticate, authorize('manager'), tableController.initializeTables);

// ==================== MENU ROUTES ====================
router.get('/menu', optionalAuth, menuController.getAllMenuItems);
router.get('/menu/category/:category', optionalAuth, menuController.getMenuByCategory);
router.get('/menu/:itemId', optionalAuth, menuController.getMenuItemById);
router.post('/menu', authenticate, authorize('manager'), menuController.createMenuItem);
router.put('/menu/:itemId', authenticate, authorize('manager'), menuController.updateMenuItem);
router.delete('/menu/:itemId', authenticate, authorize('manager'), menuController.deleteMenuItem);
router.post('/menu/initialize', authenticate, authorize('manager'), menuController.initializeMenu);

// ==================== COMPLAINT ROUTES ====================
// Static routes MUST come before parameterized routes
router.get('/complaints/stats', authenticate, authorize('manager'), complaintController.getComplaintStats);
router.get('/complaints', authenticate, authorize('manager'), complaintController.getAllComplaints);
router.get('/complaints/status/:status', authenticate, authorize('manager'), complaintController.getComplaintsByStatus);
router.get('/complaints/table/:tableId', authenticate, complaintController.getComplaintsByTable);
router.post('/complaints', authenticate, complaintController.createComplaint);
router.put('/complaints/:complaintId', authenticate, authorize('manager'), complaintController.updateComplaintStatus);

// ==================== INVENTORY ROUTES ====================
// Static routes MUST come before parameterized routes
router.get('/inventory/low-stock', authenticate, authorize('manager'), inventoryController.getLowStockItems);
router.get('/inventory', authenticate, authorize('manager'), inventoryController.getAllInventory);
router.get('/inventory/:itemId', authenticate, authorize('manager'), inventoryController.getInventoryItemById);
router.put('/inventory/:itemId/stock', authenticate, authorize('manager'), inventoryController.updateInventoryStock);
router.post('/inventory', authenticate, authorize('manager'), inventoryController.createInventoryItem);
router.post('/inventory/initialize', authenticate, authorize('manager'), inventoryController.initializeInventory);

module.exports = router;
