
import React, { useState, useEffect } from 'react';
import type { JewelryDesign } from '../types';
import { calculatePrice } from '../services/geminiService';
import ShareModal from './ShareModal';

interface CustomizeModalProps {
    jewelry: JewelryDesign;
    onClose: () => void;
    onOrder: (customizedJewelry: JewelryDesign) => void;
    onUpdateDesign?: (newMaterial: string) => void;
    isUpdatable?: boolean;
}

const ShareIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186a2.25 2.25 0 1 1 0 2.186m0-2.186 6.364 3.182m-6.364 3.182a2.25 2.25 0 1 0 0 2.186m0-2.186a2.25 2.25 0 1 1 0 2.186m0 0 6.364-3.182m0 0a2.25 2.25 0 1 0 0-2.186m0 2.186a2.25 2.25 0 1 1 0-2.186m0 0-6.364-3.182" />
    </svg>
);


const CustomizeModal: React.FC<CustomizeModalProps> = ({ jewelry, onClose, onOrder, onUpdateDesign, isUpdatable = false }) => {
    const [selectedMaterial, setSelectedMaterial] = useState(jewelry.material);
    const [selectedSize, setSelectedSize] = useState(jewelry.size);
    const [currentPrice, setCurrentPrice] = useState(jewelry.price);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);

    useEffect(() => {
        const newPrice = calculatePrice(jewelry.jewelryType, selectedMaterial);
        setCurrentPrice(newPrice);
    }, [selectedMaterial, jewelry.jewelryType]);

    const handleOrder = () => {
        onOrder({
            ...jewelry,
            material: selectedMaterial,
            size: selectedSize,
            price: currentPrice,
        });
    };

    const handleUpdate = () => {
        if (onUpdateDesign) {
            onUpdateDesign(selectedMaterial);
        }
    };

    const renderSizeOptions = () => {
        if (jewelry.jewelryType === 'Ring') {
            return Array.from({ length: 6 }, (_, i) => i + 5).map(s => <option key={s} value={s}>{s}</option>);
        }
        return ['S', 'M', 'L'].map(s => <option key={s} value={s}>{s}</option>);
    };

    return (
        <div className="fixed inset-0 bg-gradient-to-br from-stone-900/80 via-rose-900/40 to-purple-900/60 backdrop-blur-lg flex items-center justify-center z-50 p-4 animate-fade-in" onClick={onClose}>
            {isShareModalOpen && <ShareModal jewelry={jewelry} onClose={() => setIsShareModalOpen(false)} />}

            <div className="relative bg-gradient-to-br from-white via-rose-50/50 to-purple-50/30 rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto animate-scale flex flex-col md:flex-row border-2 border-white/50" onClick={(e) => e.stopPropagation()}>
                {/* Image Column */}
                <div className="md:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center bg-gradient-to-br from-rose-100/50 to-purple-100/30">
                    <div className="w-full max-w-md">
                        <div className="aspect-square w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white/70 hover-lift">
                            <img src={jewelry.images.front} alt={jewelry.description} className="w-full h-full object-cover" />
                        </div>
                        <div className="mt-6 text-center">
                            <div className="inline-block px-4 py-2 bg-white/80 rounded-full shadow-md border border-rose-200">
                                <p className="text-xs uppercase font-bold text-rose-600 tracking-wider">Preview</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details Column */}
                <div className="md:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col bg-white/70">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex-1">
                            <div className="inline-block px-3 py-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold rounded-full mb-3 shadow-md">
                                CUSTOMIZE YOUR ORDER
                            </div>
                            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 mb-3 leading-tight">{jewelry.description}</h2>
                            <p className="text-stone-600 text-sm capitalize flex items-center gap-2">
                                <span className="inline-block w-2 h-2 bg-rose-500 rounded-full"></span>
                                {jewelry.jewelryType}
                                <span className="text-stone-400">•</span>
                                Starting from {calculatePrice(jewelry.jewelryType, 'Silver-plated')} PKR
                            </p>
                        </div>
                        <button
                            onClick={() => setIsShareModalOpen(true)}
                            className="ml-4 p-3 text-stone-500 hover:text-rose-500 hover:bg-rose-100 rounded-full transition-all shadow-md border border-stone-200 hover:border-rose-300"
                            title="Share this design"
                        >
                            <ShareIcon className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 space-y-5 mb-6">
                        <div>
                            <label htmlFor="material-select" className="block text-sm font-bold text-stone-700 mb-2 flex items-center gap-2">
                                <svg className="w-4 h-4 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                Material
                            </label>
                            <select
                                id="material-select"
                                value={selectedMaterial}
                                onChange={e => setSelectedMaterial(e.target.value)}
                                className="w-full p-4 bg-white border-2 border-rose-200 rounded-xl shadow-sm focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all font-semibold text-stone-700 hover:border-rose-300"
                            >
                                <option>Gold-plated</option>
                                <option>Silver-plated</option>
                                <option>Rose Gold</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="size-select" className="block text-sm font-bold text-stone-700 mb-2 flex items-center gap-2">
                                <svg className="w-4 h-4 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                                Size
                            </label>
                            <select
                                id="size-select"
                                value={selectedSize}
                                onChange={e => setSelectedSize(e.target.value)}
                                className="w-full p-4 bg-white border-2 border-rose-200 rounded-xl shadow-sm focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all font-semibold text-stone-700 hover:border-rose-300"
                            >
                                {renderSizeOptions()}
                            </select>
                        </div>
                    </div>

                    <div className="mb-6 p-6 bg-gradient-to-br from-amber-50 to-rose-50 rounded-2xl border-2 border-rose-200 shadow-inner">
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-xs uppercase font-bold text-rose-600 tracking-wider mb-1">Total Price</p>
                                <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600">
                                    {currentPrice}
                                    <span className="text-2xl ml-1">PKR</span>
                                </p>
                            </div>
                            <div className="text-right text-xs text-stone-600">
                                <p className="font-semibold">Pay {Math.round(currentPrice * 0.2)} PKR now</p>
                                <p className="text-stone-500">Rest on delivery</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto flex flex-col gap-3">
                        <button
                            onClick={handleOrder}
                            className="w-full px-8 py-5 text-lg font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 rounded-xl transition-all shadow-xl hover:shadow-2xl hover:scale-105 transform"
                        >
                            Order Now ✨
                        </button>
                        {isUpdatable && onUpdateDesign && (
                            <button
                                onClick={handleUpdate}
                                className="w-full px-6 py-3 text-sm font-bold text-stone-700 bg-stone-200 hover:bg-stone-300 rounded-xl transition-all shadow-md"
                            >
                                Update Design with this Material
                            </button>
                        )}
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white rounded-full text-stone-600 shadow-xl hover:bg-rose-100 hover:text-rose-600 transition-all hover:scale-110 text-2xl font-bold border-2 border-stone-200 hover:border-rose-300 z-10"
                >
                    ×
                </button>
            </div>
        </div>
    );
};

export default CustomizeModal;
