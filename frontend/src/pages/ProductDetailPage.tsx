import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { catalogData } from '../data/catalog';

const ProductDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const product = catalogData.find(item => item.id === id);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-stone-800 mb-4">Product not found</h2>
                <Link to="/collections" className="text-rose-600 hover:underline">
                    ← Back to Collections
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 pt-28 pb-20 px-4">
            <div className="max-w-6xl mx-auto">
                <button
                    onClick={() => navigate(-1)}
                    className="mb-8 flex items-center gap-2 text-stone-600 hover:text-stone-800 transition-colors group"
                >
                    <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Product Images */}
                    <div className="space-y-4 animate-fade-in">
                        <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl bg-white">
                            <img
                                src={product.images.front}
                                alt={product.description}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg bg-white">
                                <img
                                    src={product.images.side}
                                    alt={`${product.description} side view`}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg bg-white">
                                <img
                                    src={product.images.worn}
                                    alt={`${product.description} worn`}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col justify-center animate-fade-in" style={{ animationDelay: '100ms' }}>
                        <div className="glass morphism rounded-3xl p-8 shadow-xl border border-white/50">
                            <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-800 mb-6">
                                {product.description}
                            </h1>

                            <div className="flex items-baseline gap-3 mb-8">
                                <span className="text-4xl font-bold text-rose-600">{product.price} PKR</span>
                                <span className="text-sm text-stone-600">Total Price</span>
                            </div>

                            <div className="space-y-4 mb-8 pb-8 border-b border-stone-200">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold text-stone-600 w-24">Type:</span>
                                    <span className="text-stone-800 capitalize">{product.jewelryType}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold text-stone-600 w-24">Material:</span>
                                    <span className="text-stone-800">{product.material}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold text-stone-600 w-24">Size:</span>
                                    <span className="text-stone-800">{product.size}</span>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-rose-200 rounded-xl p-5 mb-8">
                                <p className="text-sm text-stone-700">
                                    <strong className="text-rose-600">20% Advance Payment:</strong> Pay only {Math.round(product.price * 0.2)} PKR now via Easypaisa, and the remaining amount on delivery.
                                </p>
                            </div>

                            <button
                                onClick={() => navigate(`/checkout?product=${product.id}`)}
                                className="w-full px-8 py-5 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                            >
                                Order Now ✨
                            </button>

                            <div className="mt-6 space-y-3 text-sm text-stone-600">
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Free shipping across Pakistan
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Cash on delivery available
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    30-day return policy
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
