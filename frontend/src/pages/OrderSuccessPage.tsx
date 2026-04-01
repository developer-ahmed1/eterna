import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const OrderSuccessPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const orderNumber = searchParams.get('orderNumber');

    useEffect(() => {
        // Confetti effect or celebration animation could be added here
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-rose-50 to-purple-100 flex items-center justify-center px-4 pt-20">
            <div className="max-w-2xl w-full">
                <div className="glass morphism rounded-3xl p-12 shadow-2xl border border-white/50 text-center animate-fade-in-up">
                    {/* Success Icon */}
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-xl mb-8 animate-scale">
                        <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    <h1 className="font-serif text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600 mb-4">
                        Order Placed Successfully!
                    </h1>

                    <p className="text-lg text-stone-700 mb-8">
                        Thank you for choosing Eterna. Your order has been received and will be processed shortly.
                    </p>

                    {orderNumber && (
                        <div className="bg-white/70 rounded-2xl p-6 border-2 border-emerald-200 mb-8 inline-block">
                            <p className="text-sm text-stone-600 mb-2">Your Order Number</p>
                            <p className="text-2xl font-mono font-bold text-emerald-600">{orderNumber}</p>
                        </div>
                    )}

                    <div className="space-y-4 text-left bg-gradient-to-br from-amber-50 to-rose-50 rounded-2xl p-6 mb-8">
                        <h3 className="font-semibold text-lg text-stone-800 mb-4">What happens next?</h3>
                        <div className="space-y-3">
                            <div className="flex gap-3">
                                <span className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                                <p className="text-stone-700">We'll verify your payment within 24 hours</p>
                            </div>
                            <div className="flex gap-3">
                                <span className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                                <p className="text-stone-700">You'll receive an email confirmation</p>
                            </div>
                            <div className="flex gap-3">
                                <span className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                                <p className="text-stone-700">Your order will be crafted with care</p>
                            </div>
                            <div className="flex gap-3">
                                <span className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                                <p className="text-stone-700">We'll ship it to your doorstep</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        {orderNumber && (
                            <Link
                                to={`/track?order=${orderNumber}`}
                                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                            >
                                Track Your Order
                            </Link>
                        )}
                        <Link
                            to="/collections"
                            className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2 border-emerald-500"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccessPage;
