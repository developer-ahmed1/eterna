import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    orderNumber: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    customerInfo: {
        fullName: {
            type: String,
            required: true
        },
        phone: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        address: {
            type: String,
            required: true
        },
        city: {
            type: String,
            required: true
        },
        specialInstructions: {
            type: String,
            default: ''
        }
    },
    jewelry: {
        id: String,
        description: String,
        baseDescription: String,
        jewelryType: String,
        material: String,
        size: String,
        price: Number,
        images: {
            front: String,
            side: String,
            worn: String
        }
    },
    payment: {
        totalAmount: Number,
        advanceAmount: Number,
        advancePercentage: {
            type: Number,
            default: 20
        },
        easypaisaNumber: {
            type: String,
            default: '03350134115'
        },
        screenshotUrl: String,
        verified: {
            type: Boolean,
            default: false
        },
        verifiedAt: Date
    },
    status: {
        type: String,
        enum: [
            'Pending Payment Verification',
            'Payment Confirmed',
            'In Production',
            'Shipped',
            'Delivered',
            'Cancelled'
        ],
        default: 'Pending Payment Verification'
    },
    statusHistory: [{
        status: String,
        timestamp: {
            type: Date,
            default: Date.now
        },
        note: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt timestamp before saving
orderSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

// Add initial status to history on creation
orderSchema.pre('save', function (next) {
    if (this.isNew) {
        this.statusHistory.push({
            status: this.status,
            timestamp: this.createdAt,
            note: 'Order created'
        });
    }
    next();
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
