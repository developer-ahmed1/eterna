import React from 'react';
import { Link } from 'react-router-dom';

const FavoritesPage: React.FC = () => {
    const [favorites, setFavorites] = React.useState<any[]>([]);

    React.useEffect(() => {
        const stored = localStorage.getItem('eterna-favourites');
        if (stored) {
            setFavorites(JSON.parse(stored));
        }
    }, []);

    const removeFavorite = (id: string) => {
        const updated = favorites.filter(item => item.id !== id);
        setFavorites(updated);
        localStorage.setItem('eterna-favourites', JSON.stringify(updated));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 pt-28 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12 animate-fade-in-up">
                    <h1 className="font-serif text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-4">
                        My Favorites
                    </h1>
                    <p className="text-lg text-stone-600">
                        Your saved jewelry designs and collections
                    </p>
                </div>

                {favorites.length === 0 ? (
                    <div className="text-center py-20">
                        <svg className="w-24 h-24 mx-auto text-stone-300 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-2">No favorites yet</h2>
                        <p className="text-stone-600 mb-8">Start adding jewelry you love to your favorites!</p>
                        <Link
                            to="/collections"
                            className="inline-block px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all"
                        >
                            Browse Collections
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {favorites.map((item) => (
                            <div key={item.id} className="glassmorphism rounded-2xl overflow-hidden shadow-lg hover-lift group">
                                <div className="relative aspect-square overflow-hidden">
                                    <img
                                        src={item.images.front}
                                        alt={item.description}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <button
                                        onClick={() => removeFavorite(item.id)}
                                        className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="p-4">
                                    <h3 className="font-serif font-bold text-stone-800 mb-2 line-clamp-2">{item.description}</h3>
                                    <p className="text-sm text-stone-600 capitalize mb-3">{item.material} • Size {item.size}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-rose-600 font-bold text-lg">{item.price} PKR</span>
                                        <Link
                                            to={`/checkout?product=${item.id === item.id.startsWith('cat-') ? item.id : 'ai-generated'}`}
                                            className="px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-bold rounded-full hover:shadow-lg transition-all"
                                        >
                                            Order
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FavoritesPage;
