
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { JewelryDesign } from '../types';
import ImageLightbox from './ImageLightbox';
import CustomizeModal from './CustomizeModal';

interface GeneratedJewelryProps {
  jewelry: JewelryDesign;
  onEdit: (viewToEdit: keyof JewelryDesign['images'], prompt: string) => void;
  onCustomize: (change: { material?: string }) => void;
  isFavourite: boolean;
  onToggleFavourite: () => void;
}

const EditIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M17.414 2.586a2 2 0 0 0-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 0 0 0-2.828Z" />
    <path fillRule="evenodd" d="M2 6a2 2 0 0 1 2-2h4a1 1 0 0 1 0 2H4v10h10v-4a1 1 0 1 1 2 0v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6Z" clipRule="evenodd" />
  </svg>
);

const HeartIcon: React.FC<{ className?: string, isFilled?: boolean }> = ({ className, isFilled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill={isFilled ? 'currentColor' : 'none'} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
);

// Helper function to clean up AI-generated text
const cleanDescription = (text: string): string => {
  // Remove markdown formatting like **Title:** or **Description:**
  return text
    .replace(/\*\*Title:\*\*/gi, '')
    .replace(/\*\*Detailed Description.*?:\*\*/gi, '')
    .replace(/\*\*/g, '')
    .trim();
};

const GeneratedJewelry: React.FC<GeneratedJewelryProps> = ({ jewelry, onEdit, onCustomize, isFavourite, onToggleFavourite }) => {
  const navigate = useNavigate();
  const [editingView, setEditingView] = useState<keyof JewelryDesign['images'] | null>(null);
  const [editingPrompt, setEditingPrompt] = useState('');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);
  const [finalDesignForOrder, setFinalDesignForOrder] = useState<JewelryDesign>(jewelry);

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPrompt.trim() && editingView) {
      onEdit(editingView, editingPrompt);
      setEditingPrompt('');
      setEditingView(null);
    }
  };

  const handleOpenCustomize = () => {
    setFinalDesignForOrder(jewelry);
    setIsCustomizeModalOpen(true);
  }

  const handleOrder = (customizedJewelry: JewelryDesign) => {
    // Store the jewelry in sessionStorage for checkout
    sessionStorage.setItem('aiGeneratedJewelry', JSON.stringify(customizedJewelry));
    // Navigate to checkout page
    navigate('/checkout?product=ai-generated');
  }

  // Clean the description text
  const cleanedDescription = cleanDescription(jewelry.description);

  return (
    <div className="bg-gradient-to-br from-white to-rose-50/30 p-6 sm:p-8 rounded-3xl border-2 border-rose-200/50 shadow-xl mt-6 flex flex-col animate-fade-in hover-lift">
      {lightboxImage && <ImageLightbox src={lightboxImage} onClose={() => setLightboxImage(null)} />}
      {isCustomizeModalOpen && (
        <CustomizeModal
          jewelry={jewelry}
          onClose={() => setIsCustomizeModalOpen(false)}
          onOrder={handleOrder}
          onUpdateDesign={(material) => {
            onCustomize({ material });
            setIsCustomizeModalOpen(false);
          }}
          isUpdatable={true}
        />
      )}

      {/* Header Section */}
      <div className="pb-6 text-center relative">
        <button
          onClick={onToggleFavourite}
          className={`absolute top-0 right-0 p-2.5 rounded-full transition-all shadow-md ${isFavourite ? 'text-rose-500 bg-rose-100' : 'text-stone-400 hover:bg-stone-100'}`}
          title={isFavourite ? "Remove from Favourites" : "Add to Favourites"}
        >
          <HeartIcon className="w-7 h-7" isFilled={isFavourite} />
        </button>

        <div className="inline-block px-4 py-1.5 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-md mb-3">
          ✨ AI-Generated Design
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 leading-tight mb-3">
          {cleanedDescription}
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-2 text-stone-600 text-sm">
          <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-stone-200">
            <span className="text-xs uppercase font-semibold text-rose-600">Type:</span>
            <span className="capitalize text-xs">{jewelry.jewelryType}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-stone-200">
            <span className="text-xs uppercase font-semibold text-rose-600">Material:</span>
            <span className="capitalize text-xs">{jewelry.material}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-stone-200">
            <span className="text-xs uppercase font-semibold text-rose-600">Size:</span>
            <span className="text-xs">{jewelry.size}</span>
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t-2 border-rose-200/50 my-6"></div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
        {Object.entries(jewelry.images).map(([key, src]) => (
          <div key={key} className="relative group overflow-hidden rounded-2xl aspect-square shadow-lg border-2 border-white">
            <img
              src={src}
              alt={`${cleanedDescription} - ${key} view`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 cursor-pointer"
              onClick={handleOpenCustomize}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6 cursor-pointer" onClick={handleOpenCustomize}>
              <span className="text-white font-bold capitalize text-xl tracking-wide">{key} View</span>
            </div>
            <button
              onClick={() => setEditingView(key as keyof JewelryDesign['images'])}
              className="absolute top-3 right-3 p-2.5 text-white bg-black/40 hover:bg-rose-500 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-lg"
              title={`Edit ${key} view`}
            >
              <EditIcon className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      {/* Edit Form */}
      {editingView && (
        <form onSubmit={handleEditSubmit} className="mb-6 flex gap-3 p-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl border-2 border-rose-200 shadow-md">
          <input
            type="text"
            value={editingPrompt}
            onChange={(e) => setEditingPrompt(e.target.value)}
            placeholder={`Edit ${editingView} view... e.g., 'Add a vintage filter'`}
            className="flex-1 px-5 py-3 text-sm bg-white border-2 border-rose-200 rounded-full focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all shadow-sm"
            autoFocus
          />
          <button type="submit" className="px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-full transition-all shadow-md">Apply</button>
          <button type="button" onClick={() => setEditingView(null)} className="px-6 py-3 text-sm font-bold text-stone-600 bg-stone-200 hover:bg-stone-300 rounded-full transition-all shadow-md">Cancel</button>
        </form>
      )}

      {/* Footer/Actions */}
      <div className="flex flex-col items-center pt-4">
        <div className="flex gap-4">
          <button
            onClick={handleOpenCustomize}
            className="px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-full transition-all duration-200 hover:scale-105 shadow-xl"
          >
            Order Now ✨
          </button>
        </div>
        <p className="text-sm text-stone-600 font-semibold mt-5 bg-white px-6 py-2 rounded-full shadow-sm border border-stone-200">
          {jewelry.price} PKR • Cash on Delivery Available
        </p>
      </div>
    </div>
  );
};

export default GeneratedJewelry;
