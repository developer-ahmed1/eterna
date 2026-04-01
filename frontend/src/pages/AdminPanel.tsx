import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const BACKEND_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

interface Order {
    _id: string;
    orderNumber: string;
    status: string;
    customerInfo: {
        fullName: string;
        email: string;
        phone: string;
        address: string;
        city: string;
        specialInstructions?: string;
    };
    jewelry: {
        description: string;
        material: string;
        size: string;
        price: number;
        images: {
            front: string;
            side: string;
            worn: string;
        };
    };
    payment: {
        totalAmount: number;
        advanceAmount: number;
        screenshotUrl?: string;
        verified: boolean;
    };
    createdAt: string;
    statusHistory: Array<{
        status: string;
        timestamp: string;
        note?: string;
    }>;
}

interface Stats {
    totalOrders: number;
    pendingPayment: number;
    inProduction: number;
    shipped: number;
    delivered: number;
    totalRevenue: number;
}

const AdminPanel: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [stats, setStats] = useState<Stats | null>(null);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [statusFilter, setStatusFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [updateNote, setUpdateNote] = useState('');

    const statusOptions = [
        'Pending Payment Verification',
        'Payment Confirmed',
        'In Production',
        'Shipped',
        'Delivered'
    ];

    useEffect(() => {
        fetchOrders();
        fetchStats();
    }, [statusFilter]);

    const fetchOrders = async () => {
        try {
            const response = await fetch(`${API_URL}/orders/admin/all?status=${statusFilter}`);
            const data = await response.json();
            if (data.success) {
                setOrders(data.orders);
            }
        } catch (err) {
            console.error('Failed to fetch orders:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await fetch(`${API_URL}/orders/admin/stats/summary`);
            const data = await response.json();
            if (data.success) {
                setStats(data.stats);
            }
        } catch (err) {
            console.error('Failed to fetch stats:', err);
        }
    };

    const updateOrderStatus = async (orderId: string, newStatus: string) => {
        try {
            const response = await fetch(`${API_URL}/orders/admin/${orderId}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus, note: updateNote || undefined })
            });

            const data = await response.json();

            if (data.success) {
                fetchOrders();
                fetchStats();
                setSelectedOrder(data.order);
                setUpdateNote('');
                alert('Order status updated successfully!');
            }
        } catch (err) {
            console.error('Failed to update status:', err);
            alert('Failed to update status');
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            'Pending Payment Verification': 'bg-yellow-100 text-yellow-800 border-yellow-300',
            'Payment Confirmed': 'bg-green-100 text-green-800 border-green-300',
            'In Production': 'bg-blue-100 text-blue-800 border-blue-300',
            'Shipped': 'bg-purple-100 text-purple-800 border-purple-300',
            'Delivered': 'bg-gray-100 text-gray-800 border-gray-300'
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-rose-500 mx-auto mb-4"></div>
                    <p className="text-stone-600">Loading admin panel...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50">
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="mb-8 animate-fade-in-up">
                    <h1 className="font-serif text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 mb-2">
                        Admin Dashboard
                    </h1>
                    <p className="text-stone-600">Manage orders and track business metrics</p>
                </div>

                {/* Stats Cards */}
                {stats && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 animate-fade-in">
                        <div className="glassmorphism rounded-2xl p-6 border border-white/50 hover-lift">
                            <p className="text-sm text-stone-500 mb-1">Total Orders</p>
                            <p className="text-3xl font-bold text-rose-600">{stats.totalOrders}</p>
                        </div>
                        <div className="glassmorphism rounded-2xl p-6 border border-white/50 hover-lift">
                            <p className="text-sm text-stone-500 mb-1">Pending Payment</p>
                            <p className="text-3xl font-bold text-yellow-600">{stats.pendingPayment}</p>
                        </div>
                        <div className="glassmorphism rounded-2xl p-6 border border-white/50 hover-lift">
                            <p className="text-sm text-stone-500 mb-1">In Production</p>
                            <p className="text-3xl font-bold text-blue-600">{stats.inProduction}</p>
                        </div>
                        <div className="glassmorphism rounded-2xl p-6 border border-white/50 hover-lift">
                            <p className="text-sm text-stone-500 mb-1">Shipped</p>
                            <p className="text-3xl font-bold text-purple-600">{stats.shipped}</p>
                        </div>
                        <div className="glassmorphism rounded-2xl p-6 border border-white/50 hover-lift">
                            <p className="text-sm text-stone-500 mb-1">Delivered</p>
                            <p className="text-3xl font-bold text-green-600">{stats.delivered}</p>
                        </div>
                        <div className="glassmorphism rounded-2xl p-6 border border-white/50 hover-lift">
                            <p className="text-sm text-stone-500 mb-1">Total Revenue</p>
                            <p className="text-3xl font-bold text-rose-600">{stats.totalRevenue.toLocaleString()} PKR</p>
                        </div>
                    </div>
                )}

                {/* Filters */}
                <div className="glassmorphism rounded-2xl p-4 mb-6 border border-white/50 flex gap-2 flex-wrap">
                    <button
                        onClick={() => setStatusFilter('all')}
                        className={`px-4 py-2 rounded-full font-semibold transition-all ${statusFilter === 'all'
                            ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                            : 'bg-white/50 text-stone-600 hover:bg-white'
                            }`}
                    >
                        All
                    </button>
                    {statusOptions.map((status) => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${statusFilter === status
                                ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                                : 'bg-white/50 text-stone-600 hover:bg-white'
                                }`}
                        >
                            {status.replace('Pending Payment Verification', 'Pending')}
                        </button>
                    ))}
                </div>

                {/* Orders List */}
                <div className="glassmorphism rounded-3xl p-6 border border-white/50 shadow-2xl">
                    <h2 className="font-serif text-2xl font-bold text-stone-800 mb-6">
                        Orders ({orders.length})
                    </h2>

                    {orders.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-stone-500">No orders found</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div
                                    key={order._id}
                                    className="bg-white/70 rounded-2xl p-6 border border-stone-200 hover:shadow-lg transition-all cursor-pointer hover-lift"
                                    onClick={() => setSelectedOrder(order)}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <p className="font-mono font-bold text-rose-600 mb-1">{order.orderNumber}</p>
                                            <p className="text-sm text-stone-500">{formatDate(order.createdAt)}</p>
                                        </div>
                                        <span className={`px-4 py-2 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-stone-500 mb-1">Customer</p>
                                            <p className="font-semibold text-stone-800">{order.customerInfo.fullName}</p>
                                            <p className="text-sm text-stone-600">{order.customerInfo.phone}</p>
                                            <p className="text-sm text-stone-600">{order.customerInfo.email}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-stone-500 mb-1">Jewelry</p>
                                            <p className="font-semibold text-stone-800">{order.jewelry.description}</p>
                                            <p className="text-sm text-stone-600">{order.jewelry.material} • Size {order.jewelry.size}</p>
                                            <p className="text-sm font-bold text-rose-600 mt-1">
                                                {order.payment.advanceAmount} PKR paid ({order.payment.verified ? '✓ Verified' : 'Pending'})
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Order Detail Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={() => setSelectedOrder(null)}>
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="p-8">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h2 className="font-serif text-3xl font-bold text-stone-800 mb-1">Order Details</h2>
                                    <p className="font-mono text-lg text-rose-600">{selectedOrder.orderNumber}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="text-stone-400 hover:text-stone-600 text-3xl leading-none"
                                >
                                    ×
                                </button>
                            </div>

                            {/* Customer Info */}
                            <div className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-2xl p-6 mb-6">
                                <h3 className="font-semibold text-stone-800 mb-3">Customer Information</h3>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-stone-500">Name</p>
                                        <p className="font-semibold">{selectedOrder.customerInfo.fullName}</p>
                                    </div>
                                    <div>
                                        <p className="text-stone-500">Email</p>
                                        <p className="font-semibold">{selectedOrder.customerInfo.email}</p>
                                    </div>
                                    <div>
                                        <p className="text-stone-500">Phone</p>
                                        <p className="font-semibold">{selectedOrder.customerInfo.phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-stone-500">City</p>
                                        <p className="font-semibold">{selectedOrder.customerInfo.city}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-stone-500">Address</p>
                                        <p className="font-semibold">{selectedOrder.customerInfo.address}</p>
                                    </div>
                                    {selectedOrder.customerInfo.specialInstructions && (
                                        <div className="col-span-2">
                                            <p className="text-stone-500">Special Instructions</p>
                                            <p className="font-semibold">{selectedOrder.customerInfo.specialInstructions}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Jewelry & Payment */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div className="bg-white rounded-2xl border-2 border-stone-200 p-6">
                                    <h3 className="font-semibold text-stone-800 mb-3">Jewelry Details</h3>
                                    <img src={selectedOrder.jewelry.images.front} alt="Jewelry" className="w-full h-48 object-cover rounded-xl mb-4" />
                                    <p className="font-semibold text-stone-800">{selectedOrder.jewelry.description}</p>
                                    <p className="text-sm text-stone-600">{selectedOrder.jewelry.material} • Size {selectedOrder.jewelry.size}</p>
                                    <p className="text-lg font-bold text-rose-600 mt-2">{selectedOrder.jewelry.price} PKR</p>
                                </div>

                                <div className="bg-white rounded-2xl border-2 border-stone-200 p-6">
                                    <h3 className="font-semibold text-stone-800 mb-3">Payment</h3>
                                    <div className="space-y-2 mb-4">
                                        <div className="flex justify-between">
                                            <span className="text-stone-600">Total Amount:</span>
                                            <span className="font-bold">{selectedOrder.payment.totalAmount} PKR</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-stone-600">Advance (20%):</span>
                                            <span className="font-bold text-rose-600">{selectedOrder.payment.advanceAmount} PKR</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-stone-600">Status:</span>
                                            <span className={`font-bold ${selectedOrder.payment.verified ? 'text-green-600' : 'text-yellow-600'}`}>
                                                {selectedOrder.payment.verified ? '✓ Verified' : 'Pending'}
                                            </span>
                                        </div>
                                    </div>
                                    {selectedOrder.payment.screenshotUrl && (
                                        <div>
                                            <p className="text-sm text-stone-500 mb-2">Payment Screenshot:</p>
                                            <a
                                                href={`${BACKEND_URL}${selectedOrder.payment.screenshotUrl}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block"
                                            >
                                                <img
                                                    src={`${BACKEND_URL}${selectedOrder.payment.screenshotUrl}`}
                                                    alt="Payment"
                                                    className="w-full rounded-xl border-2 border-stone-200 hover:border-rose-400 transition-all cursor-pointer"
                                                />
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Update Status */}
                            <div className="bg-gradient-to-r from-amber-50 to-rose-50 rounded-2xl p-6 border-2 border-rose-200">
                                <h3 className="font-semibold text-stone-800 mb-4">Update Order Status</h3>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {statusOptions.map((status) => (
                                        <button
                                            key={status}
                                            onClick={() => updateOrderStatus(selectedOrder._id, status)}
                                            disabled={selectedOrder.status === status}
                                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${selectedOrder.status === status
                                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                : 'bg-white hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:text-white shadow-sm hover:shadow-md'
                                                }`}
                                        >
                                            {status}
                                        </button>
                                    ))}
                                </div>
                                <input
                                    type="text"
                                    placeholder="Add a note (optional)"
                                    value={updateNote}
                                    onChange={(e) => setUpdateNote(e.target.value)}
                                    className="w-full p-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPanel;
