
import React, { useState } from 'react';
import type { JewelryDesign } from '../types';

interface CatalogItemProps {
  item: JewelryDesign;
  onSelect: () => void;
  isFavourite: boolean;
  onToggleFavourite: () => void;
}

const HeartIcon: React.FC<{className?: string, isFilled?: boolean}> = ({className, isFilled}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill={isFilled ? 'currentColor': 'none'} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
);

const CatalogItem: React.FC<CatalogItemProps> = ({ item, onSelect, isFavourite, onToggleFavourite }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleFavouriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavourite();
  }
  
  return (
    <div className="catalog-item bg-white/70 rounded-2xl border border-stone-200/80 shadow-lg overflow-hidden group relative cursor-pointer hover-lift animate-fade-in-up backdrop-blur-sm" onClick={onSelect}>
      <div className="aspect-square overflow-hidden relative bg-gradient-to-br from-stone-100 to-rose-50">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center skeleton">
            <div className="animate-pulse text-stone-400">Loading...</div>
          </div>
        )}
        {imageError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-rose-100 to-stone-100">
            <div className="text-center p-4">
              <svg className="w-16 h-16 mx-auto mb-2 text-rose-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-xs text-stone-500 font-semibold">{item.description}</p>
            </div>
          </div>
        ) : (
          <img 
            src={item.images.front} 
            alt={item.description}
            className={`w-full h-full object-cover image-zoom transition-all duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="lazy"
          />
        )}
      </div>
      
      <button 
        onClick={handleFavouriteClick}
        className={`absolute top-3 right-3 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 z-10 ${
          isFavourite 
            ? 'text-rose-500 bg-white shadow-lg' 
            : 'text-white bg-black/40 opacity-0 group-hover:opacity-100'
        }`}
        title={isFavourite ? "Remove from Favourites" : "Add to Favourites"}
      >
        <HeartIcon className="w-5 h-5" isFilled={isFavourite} />
      </button>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
      
      <div className="absolute bottom-0 left-0 p-5 w-full transform transition-all duration-300 group-hover:translate-y-0">
        <h3 className="text-white font-serif text-xl font-bold mb-1 drop-shadow-lg line-clamp-2">{item.description}</h3>
        <div className="flex items-center gap-2">
          <p className="text-rose-300 text-lg font-bold drop-shadow-lg">{item.price} PKR</p>
          <span className="text-white/70 text-xs">• {item.material}</span>
        </div>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 via-transparent to-transparent backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
        <button 
          className="px-8 py-3 text-sm font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 animate-glow pointer-events-auto"
        >
          ✨ View Details
        </button>
      </div>
    </div>
  );
};

export default CatalogItem;
