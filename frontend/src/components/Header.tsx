
import React from 'react';

interface HeaderProps {
  favouritesCount: number;
  onFavouritesClick: () => void;
}

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
);


const Header: React.FC<HeaderProps> = ({ favouritesCount, onFavouritesClick }) => {
  return (
    <header className="sticky top-0 z-40 text-center p-5 border-b border-stone-200/50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center w-full">
        <div className="w-1/3"></div>
        <div className="w-1/3 flex flex-col items-center animate-fade-in-up">
          <h1 className="font-serif text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 animate-float">
            Eterna
          </h1>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-stone-500 text-sm italic">Where imagination becomes adornment</span>
            <span className="text-rose-400 animate-pulse text-lg">✨</span>
          </div>
        </div>
        <div className="w-1/3 flex justify-end pr-4">
          <button
            onClick={onFavouritesClick}
            className="relative text-stone-500 hover:text-rose-500 transition-all duration-300 transform hover:scale-110 group"
            aria-label="View favourites"
          >
            <HeartIcon className="w-8 h-8 transition-transform group-hover:animate-pulse" />
            {favouritesCount > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-scale-in shadow-lg">
                {favouritesCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
