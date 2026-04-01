import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { JewelryDesign } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface CheckoutData {
    product: JewelryDesign;
    customerInfo: {
        fullName: string;
        email: string;
        phone: string;
        city: string;
        address: string;
        specialInstructions: string;
    };
}

const PaymentPage: React.FC = () => {
    const navigate = useNavigate();
    const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
    const [paymentScreenshot, setPaymentScreenshot] = useState<File | null>(null);
    const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const easypaisaNumber = '03350134115';

    useEffect(() => {
        const stored = sessionStorage.getItem('checkoutData');
        if (stored) {
            setCheckoutData(JSON.parse(stored));
        } else {
            navigate('/collections');
        }
    }, [navigate]);

    const advanceAmount = checkoutData ? Math.round(checkoutData.product.price * 0.2) : 0;

    const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPaymentScreenshot(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setScreenshotPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            setError('');
        }
    };

    const handleSubmitOrder = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!paymentScreenshot) {
            setError('Please upload your payment screenshot');
            return;
        }

        if (!checkoutData) return;

        setIsSubmitting(true);
        setError('');

        try {
            const formDataToSend = new FormData();
            formDataToSend.append('customerInfo', JSON.stringify(checkoutData.customerInfo));
            formDataToSend.append('jewelry', JSON.stringify(checkoutData.product));
            formDataToSend.append('paymentScreenshot', paymentScreenshot);

            const response = await fetch(`${API_URL}/orders/create`, {
                method: 'POST',
                body: formDataToSend
            });

            const data = await response.json();

            if (data.success) {
                // Clear checkout data
                sessionStorage.removeItem('checkoutData');
                // Navigate to success page
                navigate(`/order-success?orderNumber=${data.order.orderNumber}`);
            } else {
                setError(data.message || 'Failed to submit order. Please try again.');
            }
        } catch (err) {
            console.error('Order submission error:', err);
            setError('Network error. Please check your connection and try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!checkoutData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-rose-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 pt-28 pb-20 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Progress Indicator */}
                <div className="mb-12">
                    <div className="flex items-center justify-center gap-4">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <span className="ml-3 font-semibold text-stone-500">Order Details</span>
                        </div>
                        <div className="w-16 h-1 bg-green-500"></div>
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                                2
                            </div>
                            <span className="ml-3 font-semibold text-stone-800">Payment</span>
                        </div>
                    </div>
                </div>

                <div className="glassmorphism rounded-3xl p-8 shadow-2xl border border-white/50">
                    <h1 className="font-serif text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-8 text-center">
                        Complete Payment
                    </h1>

                    {/* Payment Instructions */}
                    <div className="bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-rose-200 rounded-2xl p-6 mb-8">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <span className="text-white text-2xl">💳</span>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-xl text-stone-800 mb-3">Payment Instructions</h3>
                                <ol className="space-y-2 text-stone-700">
                                    <li className="flex items-start gap-3">
                                        <span className="w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                                        <span>Send <strong className="text-rose-600 text-lg">{advanceAmount} PKR</strong> advance payment to Easypaisa</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                                        <div>
                                            Easypaisa Number:
                                            <div className="bg-white rounded-lg px-4 py-2 mt-2 border-2 border-rose-300">
                                                <strong className="text-2xl text-rose-600 font-mono">{easypaisaNumber}</strong>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                                        <span>Take a screenshot of the payment confirmation</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="w-6 h-6 bg-rose-500 text-white rounded-full flex-items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                                        <span>Upload the screenshot below and submit your order</span>
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-white/70 rounded-2xl p-6 border border-stone-200 shadow-md mb-8">
                        <h3 className="font-semibold text-lg text-stone-800 mb-4">Order Summary</h3>
                        <div className="flex gap-4">
                            <img
                                src={checkoutData.product.images.front}
                                alt={checkoutData.product.description}
                                className="w-20 h-20 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                                <h4 className="font-serif font-bold text-stone-800">{checkoutData.product.description}</h4>
                                <p className="text-sm text-stone-600">Total: {checkoutData.product.price} PKR</p>
                                <p className="text-sm font-bold text-rose-600">Pay Now: {advanceAmount} PKR</p>
                            </div>
                        </div>
                    </div>

                    {/* Screenshot Upload */}
                    <form onSubmit={handleSubmitOrder}>
                        <div className="border-2 border-dashed border-rose-300 rounded-2xl p-6 bg-rose-50/30 hover:bg-rose-50/50 transition-all mb-6">
                            <label htmlFor="screenshot" className="block cursor-pointer">
                                <div className="flex flex-col items-center justify-center">
                                    {screenshotPreview ? (
                                        <div className="relative w-full max-w-md">
                                            <img src={screenshotPreview} alt="Payment screenshot" className="rounded-xl shadow-lg w-full" />
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setPaymentScreenshot(null);
                                                    setScreenshotPreview(null);
                                                }}
                                                className="absolute -top-3 -right-3 bg-rose-500 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-rose-600 shadow-lg text-xl"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <svg className="w-16 h-16 text-rose-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                            </svg>
                                            <p className="text-rose-600 font-bold text-lg mb-1">Upload Payment Screenshot</p>
                                            <p className="text-sm text-stone-500">Click to browse • PNG, JPG • Max 5MB</p>
                                        </>
                                    )}
                                </div>
                                <input
                                    id="screenshot"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleScreenshotChange}
                                    className="hidden"
                                />
                            </label>
                        </div>

                        {error && (
                            <div className="bg-red-100 border-2 border-red-300 text-red-700 px-6 py-4 rounded-xl mb-6">
                                <p className="font-semibold">{error}</p>
                            </div>
                        )}

                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => navigate('/checkout' + window.location.search)}
                                className="flex-1 px-6 py-4 bg-stone-200 text-stone-700 font-bold rounded-xl hover:bg-stone-300 transition-all shadow-md"
                                disabled={isSubmitting}
                            >
                                ← Back
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 px-6 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Order ✨'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
