import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { catalogData } from '../data/catalog';
import type { JewelryDesign } from '../types';

const CollectionsPage: React.FC = () => {
    const [filter, setFilter] = useState<string>('all');
    const [sortBy, setSortBy] = useState<string>('featured');

    // Filter items
    const filteredItems = filter === 'all'
        ? catalogData
        : catalogData.filter(item => item.jewelryType.toLowerCase() === filter.toLowerCase());

    // Sort items
    const sortedItems = [...filteredItems].sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        return 0; // featured (default order)
    });

    const filters = [
        { value: 'all', label: 'All Jewelry' },
        { value: 'ring', label: 'Rings' },
        { value: 'bracelet', label: 'Bracelets' },
        { value: 'necklace', label: 'Necklaces' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50">
            {/* Header */}
            <div className="pt-32 pb-16 px-4 text-center">
                <h1 className="font-serif text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 mb-4 animate-fade-in-up">
                    Our Collections
                </h1>
                <p className="text-lg text-stone-600 max-w-2xl mx-auto animate-fade-in">
                    Discover our exquisite range of AI-designed jewelry pieces
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 pb-20">
                {/* Filters & Sort */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
                    {/* Filter Tabs */}
                    <div className="flex flex-wrap gap-2 justify-center">
                        {filters.map(({ value, label }) => (
                            <button
                                key={value}
                                onClick={() => setFilter(value)}
                                className={`px-6 py-2.5 rounded-full font-semibold transition-all shadow-md ${filter === value
                                        ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg scale-105'
                                        : 'bg-white text-stone-700 hover:bg-stone-100'
                                    }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* Sort Dropdown */}
                    <div className="flex items-center gap-3">
                        <label className="text-sm font-semibold text-stone-700">Sort by:</label>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-stone-200 rounded-full font-semibold text-stone-700 focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
                        >
                            <option value="featured">Featured</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {/* Results Count */}
                <div className="mb-8">
                    <p className="text-stone-600">
                        Showing <span className="font-bold">{sortedItems.length}</span> {sortedItems.length === 1 ? 'item' : 'items'}
                    </p>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {sortedItems.map((item, index) => (
                        <Link
                            key={item.id}
                            to={`/product/${item.id}`}
                            className="group animate-fade-in"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover-lift">
                                <div className="aspect-square overflow-hidden bg-stone-100">
                                    <img
                                        src={item.images.front}
                                        alt={item.description}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="p-5">
                                    <h3 className="font-serif text-lg font-semibold text-stone-800 mb-2 group-hover:text-rose-600 transition-colors line-clamp-2">
                                        {item.description}
                                    </h3>
                                    <p className="text-sm text-stone-600 capitalize mb-3">
                                        {item.material} • {item.jewelryType}
                                    </p>
                                    <div className="flex justify-between items-center">
                                        <p className="text-2xl font-bold text-rose-600">{item.price} PKR</p>
                                        <span className="text-sm font-semibold text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                            View Details →
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* No Results */}
                {sortedItems.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-xl text-stone-600">No items found in this category</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CollectionsPage;
