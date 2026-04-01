import React from 'react';
import { Link } from 'react-router-dom';
import { catalogData } from '../data/catalog';

const HomePage: React.FC = () => {
    // Get featured items (first 3)
    const featuredItems = catalogData.slice(0, 3);

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Background with gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-rose-50 to-purple-100"></div>

                {/* Animated background orbs */}
                <div className="absolute top-20 right-20 w-96 h-96 bg-rose-300/30 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

                {/* Content */}
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
                    <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 mb-6">
                        Eterna
                    </h1>
                    <p className="text-2xl md:text-3xl text-stone-700 mb-4 font-light">
                        Timeless Elegance, Crafted by AI
                    </p>
                    <p className="text-lg text-stone-600 mb-12 max-w-2xl mx-auto">
                        Discover exquisite jewelry pieces designed with artificial intelligence and human artistry
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/collections"
                            className="px-10 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                        >
                            Browse Collections
                        </Link>
                        <Link
                            to="/ai-studio"
                            className="px-10 py-4 bg-white text-rose-600 font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2 border-rose-500"
                        >
                            Create Custom Design
                        </Link>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                    <svg className="w-6 h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </section>

            {/* Featured Collections */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 animate-fade-in">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-800 mb-4">
                            Featured Collections
                        </h2>
                        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
                            Handpicked pieces that embody elegance and sophistication
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {featuredItems.map((item, index) => (
                            <Link
                                key={item.id}
                                to={`/product/${item.id}`}
                                className="group animate-fade-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover-lift bg-white">
                                    <div className="aspect-square overflow-hidden">
                                        <img
                                            src={item.images.front}
                                            alt={item.description}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-serif text-xl font-semibold text-stone-800 mb-2 group-hover:text-rose-600 transition-colors">
                                            {item.description}
                                        </h3>
                                        <p className="text-stone-600 text-sm capitalize mb-3">{item.material} • {item.jewelryType}</p>
                                        <p className="text-2xl font-bold text-rose-600">{item.price} PKR</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="text-center">
                        <Link
                            to="/collections"
                            className="inline-block px-8 py-3 bg-stone-800 text-white font-bold rounded-full hover:bg-stone-900 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                        >
                            View All Collections
                        </Link>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-stone-50 to-rose-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center animate-fade-in">
                            <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="font-serif text-2xl font-bold text-stone-800 mb-3">AI-Powered Design</h3>
                            <p className="text-stone-600">Create unique, personalized jewelry with cutting-edge AI technology</p>
                        </div>

                        <div className="text-center animate-fade-in" style={{ animationDelay: '100ms' }}>
                            <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="font-serif text-2xl font-bold text-stone-800 mb-3">Premium Quality</h3>
                            <p className="text-stone-600">High-quality materials and expert craftsmanship in every piece</p>
                        </div>

                        <div className="text-center animate-fade-in" style={{ animationDelay: '200ms' }}>
                            <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="font-serif text-2xl font-bold text-stone-800 mb-3">Fast Delivery</h3>
                            <p className="text-stone-600">Quick processing and secure delivery to your doorstep</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                        Ready to Create Your Dream Jewelry?
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Use our AI-powered design studio to bring your vision to life
                    </p>
                    <Link
                        to="/ai-studio"
                        className="inline-block px-10 py-4 bg-white text-rose-600 font-bold rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 transition-all"
                    >
                        Start Designing Now
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
