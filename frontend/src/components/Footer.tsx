import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gradient-to-br from-stone-900 to-stone-800 text-white py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="font-serif text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-400 mb-4">
                            Eterna
                        </h3>
                        <p className="text-stone-400 text-sm">
                            AI-powered custom jewelry design. Create your perfect piece with our intelligent design studio.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
                        <div className="flex flex-col space-y-2">
                            <Link to="/collections" className="text-stone-400 hover:text-rose-400 transition-colors text-sm">Collections</Link>
                            <Link to="/ai-studio" className="text-stone-400 hover:text-rose-400 transition-colors text-sm">AI Studio</Link>
                            <Link to="/favorites" className="text-stone-400 hover:text-rose-400 transition-colors text-sm">My Favorites</Link>
                            <Link to="/track" className="text-stone-400 hover:text-rose-400 transition-colors text-sm">Track Order</Link>
                        </div>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Support</h4>
                        <div className="flex flex-col space-y-2">
                            <Link to="/contact" className="text-stone-400 hover:text-rose-400 transition-colors text-sm">Contact Us</Link>
                            <Link to="/size-guide" className="text-stone-400 hover:text-rose-400 transition-colors text-sm">Size Guide</Link>
                            <Link to="/terms" className="text-stone-400 hover:text-rose-400 transition-colors text-sm">Terms & Conditions</Link>
                            <Link to="/about" className="text-stone-400 hover:text-rose-400 transition-colors text-sm">About</Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-stone-700 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-stone-400 text-sm">
                            © 2024 Eterna. All rights reserved.
                        </p>
                        <div className="flex gap-4 text-sm text-stone-400">
                            <a href="mailto:ahmednadeemarain.75@gmail.com" className="hover:text-rose-400 transition-colors">
                                ahmednadeemarain.75@gmail.com
                            </a>
                            <span>•</span>
                            <a href="tel:03341209515" className="hover:text-rose-400 transition-colors">
                                0334 1209515
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
