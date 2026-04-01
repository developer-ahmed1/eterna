import React, { useState, useRef } from 'react';
import DesignStudio from '../components/DesignStudio';
import type { JewelryDesign } from '../types';

const AIStudioPage: React.FC = () => {
    const [favourites, setFavourites] = useState<JewelryDesign[]>(() => {
        const stored = localStorage.getItem('eterna-favourites');
        return stored ? JSON.parse(stored) : [];
    });

    const favouritesRef = useRef<HTMLDivElement>(null);

    const handleToggleFavourite = (item: JewelryDesign) => {
        setFavourites(prev => {
            const exists = prev.find(fav => fav.id === item.id);
            const newFavourites = exists
                ? prev.filter(fav => fav.id !== item.id)
                : [...prev, item];

            localStorage.setItem('eterna-favourites', JSON.stringify(newFavourites));
            return newFavourites;
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 pt-28 pb-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12 animate-fade-in-up">
                    <h1 className="font-serif text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 mb-4">
                        AI Design Studio
                    </h1>
                    <p className="text-lg text-stone-600 max-w-3xl mx-auto">
                        Create your perfect jewelry piece with the power of artificial intelligence.
                        Simply describe your vision, and watch it come to life.
                    </p>
                </div>

                <DesignStudio
                    favourites={favourites}
                    onToggleFavourite={handleToggleFavourite}
                    favouritesRef={favouritesRef}
                />
            </div>
        </div>
    );
};

export default AIStudioPage;
