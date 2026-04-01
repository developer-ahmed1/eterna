import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { catalogData } from '../data/catalog';
import type { JewelryDesign } from '../types';

const CheckoutPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const productId = searchParams.get('product');

    const [product, setProduct] = useState<JewelryDesign | null>(null);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        city: '',
        address: '',
        specialInstructions: ''
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (productId) {
            // Check if it's an AI-generated product
            if (productId === 'ai-generated') {
                const aiJewelry = sessionStorage.getItem('aiGeneratedJewelry');
                if (aiJewelry) {
                    setProduct(JSON.parse(aiJewelry));
                } else {
                    navigate('/ai-studio');
                }
            } else {
                // Regular catalog product
                const found = catalogData.find(item => item.id === productId);
                if (found) {
                    setProduct(found);
                } else {
                    navigate('/collections');
                }
            }
        } else {
            navigate('/collections');
        }
    }, [productId, navigate]);

    const advanceAmount = product ? Math.round(product.price * 0.2) : 0;

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.fullName.trim()) newErrors.fullName = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.address.trim()) newErrors.address = 'Address is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error for this field
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: ''
            });
        }
    };

    const handleContinueToPayment = (e: React.FormEvent) => {
        e.preventDefault();

        if (validateForm()) {
            // Store form data in sessionStorage
            sessionStorage.setItem('checkoutData', JSON.stringify({
                product,
                customerInfo: formData
            }));

            // Navigate to payment page
            navigate('/payment');
        }
    };

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-rose-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 pt-28 pb-20 px-4">
            <div className="max-w-5xl mx-auto">
                {/* Progress Indicator */}
                <div className="mb-12">
                    <div className="flex items-center justify-center gap-4">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                                1
                            </div>
                            <span className="ml-3 font-semibold text-stone-800">Order Details</span>
                        </div>
                        <div className="w-16 h-1 bg-stone-300"></div>
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-stone-200 text-stone-500 rounded-full flex items-center justify-center font-bold">
                                2
                            </div>
                            <span className="ml-3 font-semibold text-stone-500">Payment</span>
                        </div>
                    </div>
                </div>

                <div className="glass morphism rounded-3xl p-8 shadow-2xl border border-white/50">
                    <h1 className="font-serif text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-8 text-center">
                        Complete Your Order
                    </h1>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Product Summary */}
                        <div className="order-2 lg:order-1">
                            <h2 className="font-semibold text-xl text-stone-800 mb-6">Order Summary</h2>

                            <div className="bg-white/70 rounded-2xl p-6 border border-stone-200 shadow-md">
                                <div className="flex gap-4 mb-4">
                                    <img
                                        src={product.images.front}
                                        alt={product.description}
                                        className="w-24 h-24 object-cover rounded-lg"
                                    />
                                    <div className="flex-1">
                                        <h3 className="font-serif font-bold text-stone-800">{product.description}</h3>
                                        <p className="text-sm text-stone-600 capitalize">{product.material} • Size {product.size}</p>
                                    </div>
                                </div>

                                <div className="border-t border-stone-200 pt-4 space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-stone-600">Jewelry Price</span>
                                        <span className="font-semibold">{product.price} PKR</span>
                                    </div>
                                    <div className="flex justify-between text-sm pb-3 border-b border-stone-200">
                                        <span className="text-rose-600 font-semibold">20% Advance Payment</span>
                                        <span className="font-bold text-rose-600">{advanceAmount} PKR</span>
                                    </div>
                                    <div className="text-xs text-stone-500">
                                        Remaining: {product.price - advanceAmount} PKR (Cash on Delivery)
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Customer Form */}
                        <div className="order-1 lg:order-2">
                            <h2 className="font-semibold text-xl text-stone-800 mb-6">Delivery Information</h2>

                            <form onSubmit={handleContinueToPayment} className="space-y-4">
                                <div>
                                    <input
                                        type="text"
                                        name="fullName"
                                        placeholder="Full Name *"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        className={`w-full p-4 bg-white/70 border rounded-xl focus:ring-2 focus:ring-rose-400 outline-none transition-all shadow-sm ${errors.fullName ? 'border-red-400' : 'border-stone-200'
                                            }`}
                                    />
                                    {errors.fullName && <p className="text-red-600 text-sm mt-1">{errors.fullName}</p>}
                                </div>

                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email Address *"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className={`w-full p-4 bg-white/70 border rounded-xl focus:ring-2 focus:ring-rose-400 outline-none transition-all shadow-sm ${errors.email ? 'border-red-400' : 'border-stone-200'
                                            }`}
                                    />
                                    {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Phone Number *"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className={`w-full p-4 bg-white/70 border rounded-xl focus:ring-2 focus:ring-rose-400 outline-none transition-all shadow-sm ${errors.phone ? 'border-red-400' : 'border-stone-200'
                                                }`}
                                        />
                                        {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
                                    </div>
                                    <div>
                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="City *"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            className={`w-full p-4 bg-white/70 border rounded-xl focus:ring-2 focus:ring-rose-400 outline-none transition-all shadow-sm ${errors.city ? 'border-red-400' : 'border-stone-200'
                                                }`}
                                        />
                                        {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city}</p>}
                                    </div>
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        name="address"
                                        placeholder="Complete Delivery Address *"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        className={`w-full p-4 bg-white/70 border rounded-xl focus:ring-2 focus:ring-rose-400 outline-none transition-all shadow-sm ${errors.address ? 'border-red-400' : 'border-stone-200'
                                            }`}
                                    />
                                    {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address}</p>}
                                </div>

                                <textarea
                                    name="specialInstructions"
                                    placeholder="Special Instructions (Optional)"
                                    value={formData.specialInstructions}
                                    onChange={handleInputChange}
                                    rows={3}
                                    className="w-full p-4 bg-white/70 border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-none transition-all shadow-sm resize-none"
                                />

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => navigate(-1)}
                                        className="flex-1 px-6 py-4 bg-stone-200 text-stone-700 font-bold rounded-xl hover:bg-stone-300 transition-all shadow-md"
                                    >
                                        ← Back
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-6 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all shadow-lg"
                                    >
                                        Continue to Payment →
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
