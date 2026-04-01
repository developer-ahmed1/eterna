import React, { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface StatusHistoryItem {
    status: string;
    timestamp: string;
    note?: string;
}

interface OrderDetails {
    orderNumber: string;
    status: string;
    jewelry: {
        description: string;
        material: string;
        size: string;
    };
    statusHistory: StatusHistoryItem[];
    createdAt: string;
}

const TrackOrder: React.FC = () => {
    const [orderNumber, setOrderNumber] = useState('');
    const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleTrack = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setOrderDetails(null);
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/orders/track/${orderNumber.trim()}`);
            const data = await response.json();

            if (data.success) {
                setOrderDetails(data.order);
            } else {
                setError(data.message || 'Order not found');
            }
        } catch (err) {
            console.error('Tracking error:', err);
            setError('Failed to track order. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    // Get URL parameter if accessing via link
    React.useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const orderParam = params.get('order');
        if (orderParam) {
            setOrderNumber(orderParam);
            // Auto-submit
            setTimeout(() => {
                const form = document.querySelector('form');
                form?.requestSubmit();
            }, 100);
        }
    }, []);

    const statusSteps = [
        'Pending Payment Verification',
        'Payment Confirmed',
        'In Production',
        'Shipped',
        'Delivered'
    ];

    const getCurrentStepIndex = (status: string) => {
        return statusSteps.indexOf(status);
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

            <div className="relative z-10 max-w-4xl mx-auto p-6 pt-28">
                {/* Header */}
                <div className="text-center mb-12 animate-fade-in-up">
                    <h1 className="font-serif text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 mb-3">
                        Track Your Order
                    </h1>
                    <p className="text-stone-600">Enter your order number to check the status</p>
                </div>

                {/* Search Form */}
                <div className="glassmorphism rounded-3xl p-8 mb-8 shadow-2xl border border-white/50 animate-scale-in">
                    <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
                        <input
                            type="text"
                            value={orderNumber}
                            onChange={(e) => setOrderNumber(e.target.value)}
                            placeholder="Enter Order Number (e.g., ETN-12345678-ABCD)"
                            required
                            className="flex-1 p-4 bg-white/70 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none transition-all shadow-sm hover:shadow-md text-center sm:text-left font-mono"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-2xl transition-all shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50"
                        >
                            {loading ? 'Tracking...' : 'Track Order'}
                        </button>
                    </form>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-100 border-2 border-red-300 text-red-700 px-6 py-4 rounded-2xl mb-8 animate-fade-in">
                        <p className="font-semibold">{error}</p>
                    </div>
                )}

                {/* Order Details */}
                {orderDetails && (
                    <div className="space-y-6 animate-fade-in-up">
                        {/* Order Info Card */}
                        <div className="glassmorphism rounded-3xl p-8 shadow-2xl border border-white/50">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <p className="text-sm text-stone-500 mb-1">Order Number</p>
                                    <p className="text-2xl font-bold font-mono text-rose-600">{orderDetails.orderNumber}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-stone-500 mb-1">Order Date</p>
                                    <p className="text-sm font-semibold text-stone-700">{formatDate(orderDetails.createdAt)}</p>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-2xl p-6 mb-6">
                                <h3 className="font-serif text-xl font-bold text-stone-800 mb-2">{orderDetails.jewelry.description}</h3>
                                <p className="text-stone-600 capitalize">{orderDetails.jewelry.material} • Size {orderDetails.jewelry.size}</p>
                            </div>

                            {/* Current Status Badge */}
                            <div className="flex items-center justify-center mb-8">
                                <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-4 rounded-full shadow-xl">
                                    <p className="text-sm font-semibold mb-1">Current Status</p>
                                    <p className="text-xl font-bold">{orderDetails.status}</p>
                                </div>
                            </div>

                            {/* Status Progress */}
                            <div className="relative">
                                <div className="flex justify-between items-center mb-12">
                                    {statusSteps.map((step, index) => {
                                        const currentIndex = getCurrentStepIndex(orderDetails.status);
                                        const isCompleted = index <= currentIndex;
                                        const isCurrent = index === currentIndex;

                                        return (
                                            <div key={step} className="flex flex-col items-center flex-1 relative">
                                                {/* Line connector */}
                                                {index < statusSteps.length - 1 && (
                                                    <div
                                                        className={`absolute top-6 left-1/2 w-full h-1 transition-all duration-500 ${index < currentIndex ? 'bg-gradient-to-r from-rose-500 to-pink-500' : 'bg-stone-200'
                                                            }`}
                                                        style={{ zIndex: 0 }}
                                                    />
                                                )}

                                                {/* Step circle */}
                                                <div
                                                    className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 transition-all duration-500 shadow-lg ${isCompleted
                                                        ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white scale-110'
                                                        : 'bg-white text-stone-400 border-2 border-stone-200'
                                                        }`}
                                                >
                                                    {isCompleted ? (
                                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                    ) : (
                                                        <span className="text-sm font-bold">{index + 1}</span>
                                                    )}
                                                </div>

                                                {/* Step label */}
                                                <p
                                                    className={`text-xs text-center mt-3 font-semibold max-w-[80px] transition-all ${isCurrent ? 'text-rose-600' : isCompleted ? 'text-stone-700' : 'text-stone-400'
                                                        }`}
                                                >
                                                    {step.replace('Pending Payment Verification', 'Payment Pending')}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Status History */}
                        <div className="glassmorphism rounded-3xl p-8 shadow-2xl border border-white/50">
                            <h3 className="font-serif text-2xl font-bold text-stone-800 mb-6">Order Timeline</h3>
                            <div className="space-y-4">
                                {orderDetails.statusHistory.slice().reverse().map((item, index) => (
                                    <div key={index} className="flex gap-4 items-start">
                                        <div className="w-3 h-3 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full mt-1.5 flex-shrink-0"></div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-stone-800">{item.status}</p>
                                            <p className="text-sm text-stone-500">{formatDate(item.timestamp)}</p>
                                            {item.note && <p className="text-sm text-stone-600 mt-1">{item.note}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Back to Home */}
                        <div className="text-center pt-4">
                            <a
                                href="/"
                                className="inline-block px-8 py-3 text-sm font-bold text-stone-600 bg-white/70 hover:bg-white rounded-full transition-all shadow-md hover:shadow-lg"
                            >
                                ← Back to Home
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TrackOrder;
