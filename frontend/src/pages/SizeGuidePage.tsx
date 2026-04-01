import React from 'react';

const SizeGuidePage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 pt-28 pb-20 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12 animate-fade-in-up">
                    <h1 className="font-serif text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-4">
                        Size Guide
                    </h1>
                    <p className="text-lg text-stone-600">
                        Find your perfect fit with our comprehensive sizing guide
                    </p>
                </div>

                {/* Ring Sizes */}
                <div className="glassmorphism p-8 rounded-2xl shadow-lg mb-8">
                    <h2 className="text-2xl font-serif font-bold text-stone-800 mb-6">Ring Sizes</h2>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-rose-100">
                                    <th className="px-4 py-3 text-left font-semibold text-stone-800">US Size</th>
                                    <th className="px-4 py-3 text-left font-semibold text-stone-800">Diameter (mm)</th>
                                    <th className="px-4 py-3 text-left font-semibold text-stone-800">Circumference (mm)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { size: 5, diameter: 15.7, circumference: 49.3 },
                                    { size: 6, diameter: 16.5, circumference: 51.9 },
                                    { size: 7, diameter: 17.3, circumference: 54.4 },
                                    { size: 8, diameter: 18.1, circumference: 57.0 },
                                    { size: 9, diameter: 19.0, circumference: 59.5 },
                                    { size: 10, diameter: 19.8, circumference: 62.1 },
                                ].map((row) => (
                                    <tr key={row.size} className="border-b border-stone-200 hover:bg-rose-50/50">
                                        <td className="px-4 py-3">{row.size}</td>
                                        <td className="px-4 py-3">{row.diameter}</td>
                                        <td className="px-4 py-3">{row.circumference}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                        <h4 className="font-semibold text-stone-800 mb-2">📏 How to Measure:</h4>
                        <ol className="list-decimal list-inside space-y-1 text-stone-700">
                            <li>Wrap a strip of paper around your finger</li>
                            <li>Mark where the paper overlaps</li>
                            <li>Measure the length in mm</li>
                            <li>Match to circumference in table above</li>
                        </ol>
                    </div>
                </div>

                {/* Necklace & Bracelet Sizes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="glassmorphism p-8 rounded-2xl shadow-lg">
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-6">Necklace Lengths</h2>
                        <div className="space-y-3">
                            <div className="flex justify-between p-3 bg-white rounded-lg">
                                <span className="font-semibold">Small (S)</span>
                                <span className="text-stone-600">16-18 inches</span>
                            </div>
                            <div className="flex justify-between p-3 bg-white rounded-lg">
                                <span className="font-semibold">Medium (M)</span>
                                <span className="text-stone-600">20-22 inches</span>
                            </div>
                            <div className="flex justify-between p-3 bg-white rounded-lg">
                                <span className="font-semibold">Large (L)</span>
                                <span className="text-stone-600">24-26 inches</span>
                            </div>
                        </div>
                    </div>

                    <div className="glassmorphism p-8 rounded-2xl shadow-lg">
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-6">Bracelet Sizes</h2>
                        <div className="space-y-3">
                            <div className="flex justify-between p-3 bg-white rounded-lg">
                                <span className="font-semibold">Small (S)</span>
                                <span className="text-stone-600">6.5-7 inches</span>
                            </div>
                            <div className="flex justify-between p-3 bg-white rounded-lg">
                                <span className="font-semibold">Medium (M)</span>
                                <span className="text-stone-600">7.5-8 inches</span>
                            </div>
                            <div className="flex justify-between p-3 bg-white rounded-lg">
                                <span className="font-semibold">Large (L)</span>
                                <span className="text-stone-600">8.5-9 inches</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Need Help */}
                <div className="mt-8 glassmorphism p-8 rounded-2xl shadow-lg text-center">
                    <h3 className="text-xl font-serif font-bold text-stone-800 mb-3">Still Need Help?</h3>
                    <p className="text-stone-600 mb-6">Our team is here to help you find the perfect fit!</p>
                    <a
                        href="/contact"
                        className="inline-block px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all"
                    >
                        Contact Us
                    </a>
                </div>
            </div>
        </div>
    );
};

export default SizeGuidePage;
