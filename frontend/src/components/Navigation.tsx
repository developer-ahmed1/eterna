import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/collections', label: 'Collections' },
        { path: '/ai-studio', label: 'AI Studio' },
        { path: '/favorites', label: 'Favorites' },
        { path: '/about', label: 'About' },
        { path: '/track', label: 'Track Order' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? 'bg-white/95 backdrop-blur-xl shadow-2xl shadow-rose-500/10'
                : 'bg-gradient-to-br from-white/90 via-rose-50/80 to-purple-50/90 backdrop-blur-md'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center py-4">
                    {/* Logo - Centered on Mobile */}
                    <div className="flex justify-between items-center md:block">
                        <Link to="/" className="flex items-center justify-center md:justify-start group">
                            <div className="relative">
                                <h1 className="font-serif text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 group-hover:scale-110 transition-all duration-300 drop-shadow-lg">
                                    Eterna
                                </h1>
                                <div className="absolute -inset-1 bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            </div>
                            <span className="ml-3 text-3xl animate-float drop-shadow-lg">✨</span>
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 rounded-xl hover:bg-rose-100 transition-all duration-300 transform hover:scale-110"
                            aria-label="Toggle menu"
                        >
                            <svg className="w-7 h-7 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>

                    {/* Desktop Navigation - Centered */}
                    <div className="hidden md:flex items-center justify-center space-x-1 lg:space-x-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative px-4 lg:px-5 py-2.5 text-sm lg:text-base font-bold transition-all duration-300 rounded-xl group ${location.pathname === link.path
                                        ? 'text-white'
                                        : 'text-stone-700 hover:text-rose-600'
                                    }`}
                            >
                                {location.pathname === link.path && (
                                    <>
                                        <span className="absolute inset-0 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 rounded-xl shadow-lg transform transition-transform duration-300 group-hover:scale-105"></span>
                                        <span className="absolute inset-0 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 rounded-xl blur-md opacity-50"></span>
                                    </>
                                )}
                                <span className="relative z-10">{link.label}</span>
                                {location.pathname !== link.path && (
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full transition-all duration-300 group-hover:w-3/4"></span>
                                )}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden transition-all duration-500 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                <div className="px-4 pt-2 pb-6 bg-gradient-to-br from-rose-50 to-purple-50 border-t-2 border-rose-200 shadow-inner">
                    <div className="space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`block px-5 py-3 text-base font-bold rounded-xl transition-all duration-300 transform hover:scale-105 hover:translate-x-2 ${location.pathname === link.path
                                        ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                                        : 'text-stone-700 hover:bg-white hover:text-rose-600 hover:shadow-md'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
