
import React from 'react';
import type { JewelryDesign } from '../types';
import CatalogItem from './CatalogItem';

interface FavouritesSectionProps {
  favourites: JewelryDesign[];
  onSelectItem: (item: JewelryDesign) => void;
  onToggleFavourite: (item: JewelryDesign) => void;
}

const FavouritesSection: React.FC<FavouritesSectionProps> = ({ favourites, onSelectItem, onToggleFavourite }) => {
  if (favourites.length === 0) {
    return null; // Don't render the section if there are no favourites
  }

  return (
    <div className="mt-12 pt-8 border-t border-stone-200">
      <h2 className="text-center font-serif text-3xl text-stone-800 mb-1">Your Favourites</h2>
      <p className="text-center text-stone-500 mb-8">The designs you love, all in one place.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {favourites.map(item => (
          <CatalogItem 
            key={item.id} 
            item={item} 
            onSelect={() => onSelectItem(item)}
            isFavourite={true} // Always true in this context
            onToggleFavourite={() => onToggleFavourite(item)}
          />
        ))}
      </div>
    </div>
  );
};

export default FavouritesSection;
