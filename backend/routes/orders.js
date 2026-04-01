import express from 'express';
import Order from '../models/Order.js';
import { v4 as uuidv4 } from 'uuid';
import { sendOrderConfirmation, sendAdminNotification, sendStatusUpdate } from '../utils/email.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure multer for payment screenshot uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/payments/');
    },
    filename: (req, file, cb) => {
        const uniqueName = `payment-${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'));
        }
    }
});

// Generate unique order number
const generateOrderNumber = () => {
    const prefix = 'ETN';
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
};

// CREATE: Submit new order
router.post('/create', upload.single('paymentScreenshot'), async (req, res) => {
    try {
        const { customerInfo, jewelry } = req.body;

        // Parse JSON strings
        const parsedCustomerInfo = typeof customerInfo === 'string' ? JSON.parse(customerInfo) : customerInfo;
        const parsedJewelry = typeof jewelry === 'string' ? JSON.parse(jewelry) : jewelry;

        // Calculate payment amounts
        const totalAmount = parsedJewelry.price;
        const advanceAmount = Math.round(totalAmount * 0.2); // 20% advance

        // Create order
        const order = new Order({
            orderNumber: generateOrderNumber(),
            customerInfo: parsedCustomerInfo,
            jewelry: parsedJewelry,
            payment: {
                totalAmount,
                advanceAmount,
                advancePercentage: 20,
                easypaisaNumber: '03350134115',
                screenshotUrl: req.file ? `/uploads/payments/${req.file.filename}` : null,
                verified: false
            },
            status: 'Pending Payment Verification'
        });

        await order.save();

        // Send emails
        try {
            await sendOrderConfirmation(order);
            await sendAdminNotification(order);
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
            // Don't fail the order creation if email fails
        }

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            order: {
                orderNumber: order.orderNumber,
                status: order.status,
                customerEmail: order.customerInfo.email
            }
        });

    } catch (error) {
        console.error('Order creation error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create order',
            error: error.message
        });
    }
});

// READ: Get order by order number (for tracking)
router.get('/track/:orderNumber', async (req, res) => {
    try {
        const { orderNumber } = req.params;

        const order = await Order.findOne({ orderNumber });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        // Return limited information for public tracking
        res.json({
            success: true,
            order: {
                orderNumber: order.orderNumber,
                status: order.status,
                jewelry: {
                    description: order.jewelry.description,
                    material: order.jewelry.material,
                    size: order.jewelry.size
                },
                statusHistory: order.statusHistory,
                createdAt: order.createdAt
            }
        });

    } catch (error) {
        console.error('Order tracking error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve order',
            error: error.message
        });
    }
});

// READ: Get all orders (admin only)
router.get('/admin/all', async (req, res) => {
    try {
        const { status, page = 1, limit = 20 } = req.query;

        const query = status && status !== 'all' ? { status } : {};

        const orders = await Order.find(query)
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const count = await Order.countDocuments(query);

        res.json({
            success: true,
            orders,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            totalOrders: count
        });

    } catch (error) {
        console.error('Admin orders fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve orders',
            error: error.message
        });
    }
});

// READ: Get single order details (admin)
router.get('/admin/:id', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        res.json({
            success: true,
            order
        });

    } catch (error) {
        console.error('Order fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve order',
            error: error.message
        });
    }
});

// UPDATE: Update order status (admin)
router.patch('/admin/:id/status', async (req, res) => {
    try {
        const { status, note } = req.body;

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        const previousStatus = order.status;
        order.status = status;

        // Add to status history
        order.statusHistory.push({
            status,
            timestamp: new Date(),
            note: note || `Status updated to ${status}`
        });

        // Auto-verify payment if status is changed to Payment Confirmed
        if (status === 'Payment Confirmed' && !order.payment.verified) {
            order.payment.verified = true;
            order.payment.verifiedAt = new Date();
        }

        await order.save();

        // Send status update email to customer
        try {
            await sendStatusUpdate(order, previousStatus);
        } catch (emailError) {
            console.error('Status update email failed:', emailError);
        }

        res.json({
            success: true,
            message: 'Order status updated successfully',
            order
        });

    } catch (error) {
        console.error('Order status update error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update order status',
            error: error.message
        });
    }
});

// GET: Order statistics (admin dashboard)
router.get('/admin/stats/summary', async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();
        const pendingPayment = await Order.countDocuments({ status: 'Pending Payment Verification' });
        const inProduction = await Order.countDocuments({ status: 'In Production' });
        const shipped = await Order.countDocuments({ status: 'Shipped' });
        const delivered = await Order.countDocuments({ status: 'Delivered' });

        const totalRevenue = await Order.aggregate([
            { $match: { 'payment.verified': true } },
            { $group: { _id: null, total: { $sum: '$payment.totalAmount' } } }
        ]);

        res.json({
            success: true,
            stats: {
                totalOrders,
                pendingPayment,
                inProduction,
                shipped,
                delivered,
                totalRevenue: totalRevenue[0]?.total || 0
            }
        });

    } catch (error) {
        console.error('Stats fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve statistics',
            error: error.message
        });
    }
});

export default router;
