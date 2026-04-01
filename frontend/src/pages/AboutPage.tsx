import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50">
            {/* Hero Section */}
            <div className="pt-32 pb-16 px-4 text-center">
                <h1 className="font-serif text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 mb-6 animate-fade-in-up">
                    About Eterna
                </h1>
                <p className="text-xl text-stone-600 max-w-3xl mx-auto animate-fade-in">
                    Where timeless elegance meets cutting-edge technology
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-4 pb-20">
                {/* Story Section */}
                <div className="glassmorphism rounded-3xl p-12 shadow-xl border border-white/50 mb-12 animate-fade-in">
                    <h2 className="font-serif text-3xl font-bold text-stone-800 mb-6">Our Story</h2>
                    <div className="space-y-4 text-stone-700 text-lg leading-relaxed">
                        <p>
                            Eterna was born from a vision to revolutionize the jewelry industry by combining traditional craftsmanship with the power of artificial intelligence.
                        </p>
                        <p>
                            We believe that everyone deserves jewelry that tells their unique story. Our AI-powered design studio empowers you to create pieces that are truly one-of-a-kind, reflecting your personal style and vision.
                        </p>
                        <p>
                            Each piece in our collection is carefully crafted using premium materials, ensuring that your jewelry not only looks beautiful but stands the test of time.
                        </p>
                    </div>
                </div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="glassmorphism rounded-2xl p-8 shadow-lg border border-white/50 text-center animate-fade-in">
                        <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                        <h3 className="font-serif text-xl font-bold text-stone-800 mb-3">Innovation</h3>
                        <p className="text-stone-600">
                            Pushing the boundaries of jewelry design with AI technology
                        </p>
                    </div>

                    <div className="glassmorphism rounded-2xl p-8 shadow-lg border border-white/50 text-center animate-fade-in" style={{ animationDelay: '100ms' }}>
                        <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                        </div>
                        <h3 className="font-serif text-xl font-bold text-stone-800 mb-3">Quality</h3>
                        <p className="text-stone-600">
                            Premium materials and expert craftsmanship in every piece
                        </p>
                    </div>

                    <div className="glassmorphism rounded-2xl p-8 shadow-lg border border-white/50 text-center animate-fade-in" style={{ animationDelay: '200ms' }}>
                        <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h3 className="font-serif text-xl font-bold text-stone-800 mb-3">Passion</h3>
                        <p className="text-stone-600">
                            Dedicated to creating jewelry that brings joy and confidence
                        </p>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="glassmorphism rounded-3xl p-12 shadow-xl border border-white/50 text-center animate-fade-in">
                    <h2 className="font-serif text-3xl font-bold text-stone-800 mb-4">
                        Ready to Create Something Beautiful?
                    </h2>
                    <p className="text-lg text-stone-600 mb-8 max-w-2xl mx-auto">
                        Explore our collections or use our AI design studio to bring your unique vision to life
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/collections"
                            className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                        >
                            Browse Collections
                        </Link>
                        <Link
                            to="/ai-studio"
                            className="px-8 py-4 bg-white text-rose-600 font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2 border-rose-500"
                        >
                            Start Designing
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
