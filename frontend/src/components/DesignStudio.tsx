
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateDesign, editImage } from '../services/geminiService';
import type { JewelryDesign } from '../types';
import GeneratedJewelry from './GeneratedJewelry';
import LoadingSpinner from './LoadingSpinner';
import { catalogData } from '../data/catalog';
import CatalogItem from './CatalogItem';
import CustomizeModal from './CustomizeModal';
import OrderModal from './OrderModal';
import FavouritesSection from './FavouritesSection';
import { checkRateLimit, incrementRateLimit, getRemainingTime } from '../utils/rateLimit';

const FileIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.122 2.122l7.81-7.81" />
    </svg>
);

interface DesignStudioProps {
    favourites: JewelryDesign[];
    onToggleFavourite: (item: JewelryDesign) => void;
    favouritesRef: React.RefObject<HTMLDivElement>;
}

const DesignStudio: React.FC<DesignStudioProps> = ({ favourites, onToggleFavourite, favouritesRef }) => {
    const navigate = useNavigate();
    const [prompt, setPrompt] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [jewelryType, setJewelryType] = useState('Ring');
    const [material, setMaterial] = useState('Silver-plated');
    const [size, setSize] = useState('7');

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedDesign, setGeneratedDesign] = useState<JewelryDesign | null>(null);

    const [itemToCustomize, setItemToCustomize] = useState<JewelryDesign | null>(null);
    const [itemToOrder, setItemToOrder] = useState<JewelryDesign | null>(null);

    // Rate limiting state
    const [rateLimitInfo, setRateLimitInfo] = useState(() => checkRateLimit());

    const resultRef = useRef<HTMLDivElement>(null);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();

        // Check rate limit first
        const limitCheck = checkRateLimit();
        setRateLimitInfo(limitCheck);

        if (!limitCheck.allowed) {
            setError(`You've reached your daily limit of 5 AI generations. Resets in ${getRemainingTime(limitCheck.resetTime)}. Browse our catalog instead!`);
            return;
        }

        if (!prompt && !imageFile) {
            setError("Please provide a description or an image.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedDesign(null);

        try {
            const design = await generateDesign({ prompt, imageFile, jewelryType, material, size });
            setGeneratedDesign(design);

            // Increment rate limit on successful generation
            incrementRateLimit();
            setRateLimitInfo(checkRateLimit());

            resultRef.current?.scrollIntoView({ behavior: 'smooth' });
        } catch (err) {
            console.error("Design generation failed:", err);
            const errorMessage = err instanceof Error ? err.message : JSON.stringify(err);
            if (errorMessage.toLowerCase().includes('quota') || errorMessage.toLowerCase().includes('resource_exhausted')) {
                setError("Our design studio is very popular right now! Please wait a moment and try again.");
            } else {
                setError("Sorry, I couldn't create the design. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = async (viewToEdit: keyof JewelryDesign['images'], editPrompt: string) => {
        if (!generatedDesign) return;

        // Check rate limit
        const limitCheck = checkRateLimit();
        setRateLimitInfo(limitCheck);

        if (!limitCheck.allowed) {
            setError(`You've reached your daily limit of 5 AI edits. Resets in ${getRemainingTime(limitCheck.resetTime)}.`);
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const imageToEdit = generatedDesign.images[viewToEdit];
            const editedImage = await editImage(imageToEdit, editPrompt);
            setGeneratedDesign(prev => {
                if (!prev) return null;
                return {
                    ...prev,
                    images: {
                        ...prev.images,
                        [viewToEdit]: editedImage
                    }
                }
            })

            // Increment rate limit on successful edit
            incrementRateLimit();
            setRateLimitInfo(checkRateLimit());
        } catch (err) {
            console.error("Image editing failed:", err);
            setError("Sorry, I couldn't edit the image. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCustomize = async (change: { material?: string }) => {
        if (!generatedDesign || !change.material) return;

        setIsLoading(true);
        setError(null);

        try {
            const design = await generateDesign({
                prompt: `A ${change.material} version of: ${generatedDesign.baseDescription}`,
                imageFile: null,
                jewelryType: generatedDesign.jewelryType,
                material: change.material,
                size: generatedDesign.size
            });
            setGeneratedDesign(design);
        } catch (err) {
            console.error("Design customization failed:", err);
            setError("Sorry, I couldn't customize the design. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleViewCatalogDetails = (item: JewelryDesign) => {
        setItemToCustomize(item);
    };

    const handleOrderFromCatalog = (customizedItem: JewelryDesign) => {
        setItemToCustomize(null);
        // Navigate to checkout with the catalog product ID
        navigate(`/checkout?product=${customizedItem.id}`);
    };

    const renderSizeOptions = () => {
        if (jewelryType === 'Ring') {
            return Array.from({ length: 6 }, (_, i) => i + 5).map(s => <option key={s} value={s}>{s}</option>);
        }
        return ['S', 'M', 'L'].map(s => <option key={s} value={s}>{s}</option>);
    };

    return (
        <div className="w-full">
            {itemToCustomize && (
                <CustomizeModal
                    jewelry={itemToCustomize}
                    onClose={() => setItemToCustomize(null)}
                    onOrder={handleOrderFromCatalog}
                />
            )}
            {itemToOrder && (
                <OrderModal jewelry={itemToOrder} onClose={() => setItemToOrder(null)} />
            )}

            <div className="glassmorphism rounded-3xl p-8 border border-white/40 shadow-2xl mb-6 relative overflow-hidden">
                {/* Decorative 3D elements */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-rose-300/20 rounded-full blur-3xl" style={{ transform: 'translateZ(20px)' }}></div>

                <h2 className="text-center font-serif text-4xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 mb-2 animate-fade-in-up">
                    Create Your Own Masterpiece
                </h2>
                <p className="text-center text-stone-600 mb-4">Use the power of AI to bring your vision to life.</p>

                {/* Rate Limit Indicator */}
                <div className="flex justify-center mb-6">
                    <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full shadow-md transition-all ${rateLimitInfo.remaining === 0
                        ? 'bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-300'
                        : rateLimitInfo.remaining <= 2
                            ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300'
                            : 'bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-green-300'
                        }`}>
                        <svg className={`w-5 h-5 ${rateLimitInfo.remaining === 0 ? 'text-red-500' : rateLimitInfo.remaining <= 2 ? 'text-amber-500' : 'text-green-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span className={`text-sm font-bold ${rateLimitInfo.remaining === 0 ? 'text-red-700' : rateLimitInfo.remaining <= 2 ? 'text-amber-700' : 'text-green-700'}`}>
                            {rateLimitInfo.remaining}/5 AI Generations Remaining
                        </span>
                        {rateLimitInfo.remaining === 0 && (
                            <span className="text-xs text-red-600 font-semibold">
                                • Resets in {getRemainingTime(rateLimitInfo.resetTime)}
                            </span>
                        )}
                    </div>
                </div>

                <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                    {/* Column 1: Type & Material */}
                    <div className="flex flex-col gap-4">
                        <div>
                            <label htmlFor="jewelryType" className="block text-sm font-medium text-stone-600 mb-1">Jewelry Type</label>
                            <select id="jewelryType" value={jewelryType} onChange={e => setJewelryType(e.target.value)} className="w-full p-2.5 border border-stone-300 rounded-lg shadow-sm focus:ring-rose-300 focus:border-rose-300">
                                <option>Ring</option>
                                <option>Bracelet</option>
                                <option>Necklace</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="material" className="block text-sm font-medium text-stone-600 mb-1">Material</label>
                            <select id="material" value={material} onChange={e => setMaterial(e.target.value)} className="w-full p-2.5 border border-stone-300 rounded-lg shadow-sm focus:ring-rose-300 focus:border-rose-300">
                                <option>Gold-plated</option>
                                <option>Silver-plated</option>
                                <option>Rose Gold</option>
                            </select>
                        </div>
                    </div>

                    {/* Column 2: Size & Prompt */}
                    <div className="flex flex-col gap-4">
                        <div>
                            <label htmlFor="size" className="block text-sm font-medium text-stone-600 mb-1">Size</label>
                            <select id="size" value={size} onChange={e => setSize(e.target.value)} className="w-full p-2.5 border border-stone-300 rounded-lg shadow-sm focus:ring-rose-300 focus:border-rose-300">
                                {renderSizeOptions()}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="imageFile" className="block text-sm font-medium text-stone-600 mb-1">Inspiration Image</label>
                            <label className={`w-full p-2.5 border border-stone-300 rounded-lg shadow-sm flex items-center gap-2 cursor-pointer ${imageFile ? 'text-rose-600 border-rose-300' : 'text-stone-500'}`}>
                                <FileIcon className="w-5 h-5" />
                                <span className="text-sm truncate">{imageFile ? imageFile.name : 'Upload an image...'}</span>
                                <input id="imageFile" type="file" onChange={e => setImageFile(e.target.files ? e.target.files[0] : null)} className="hidden" accept="image/*" />
                            </label>
                        </div>
                    </div>

                    {/* Column 3: Description */}
                    <div className="lg:col-span-2 flex flex-col">
                        <label htmlFor="prompt" className="block text-sm font-medium text-stone-600 mb-1">Description</label>
                        <textarea
                            id="prompt"
                            value={prompt}
                            onChange={e => setPrompt(e.target.value)}
                            placeholder="e.g., a delicate silver ring with a single small pearl..."
                            className="w-full p-2.5 border border-stone-300 rounded-lg shadow-sm focus:ring-rose-300 focus:border-rose-300 h-24 resize-none"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="lg:col-span-4 flex justify-center mt-2">
                        <button type="submit" disabled={isLoading} className="px-10 py-3 text-base font-bold text-white bg-rose-500 hover:bg-rose-600 rounded-full transition-all duration-200 hover:scale-105 shadow-lg disabled:bg-stone-300 disabled:cursor-not-allowed">
                            {isLoading ? 'Designing...' : '✨ Generate Design'}
                        </button>
                    </div>
                </form>
            </div>

            {error && <p className="text-center text-red-500 bg-red-100 p-3 rounded-lg">{error}</p>}

            <div className="mt-6" ref={resultRef}>
                {isLoading && !generatedDesign && (
                    <div className="text-center p-10 flex flex-col items-center justify-center gap-4">
                        <LoadingSpinner />
                        <p className="text-stone-500 animate-pulse">Crafting your design, please wait...</p>
                    </div>
                )}
                {generatedDesign && <GeneratedJewelry jewelry={generatedDesign} onEdit={handleEdit} onCustomize={handleCustomize} isFavourite={favourites.some(f => f.id === generatedDesign.id)} onToggleFavourite={() => onToggleFavourite(generatedDesign)} />}
            </div>

            <div className="mt-12 pt-8 border-t border-stone-200">
                <h2 className="text-center font-serif text-3xl text-stone-800 mb-1 animate-fade-in-up">Explore Our Collection</h2>
                <p className="text-center text-stone-500 mb-8 animate-fade-in-up stagger-1">Curated designs, ready to be yours.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {catalogData.map((item, index) => (
                        <div key={item.id} className={`stagger-${Math.min(index + 1, 6)}`}>
                            <CatalogItem
                                item={item}
                                onSelect={() => handleViewCatalogDetails(item)}
                                isFavourite={favourites.some(f => f.id === item.id)}
                                onToggleFavourite={() => onToggleFavourite(item)}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div ref={favouritesRef}>
                <FavouritesSection
                    favourites={favourites}
                    onSelectItem={handleViewCatalogDetails}
                    onToggleFavourite={onToggleFavourite}
                />
            </div>

        </div>
    );
};

export default DesignStudio;
