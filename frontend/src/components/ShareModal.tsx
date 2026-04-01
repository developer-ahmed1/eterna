
import React, { useState } from 'react';
import type { JewelryDesign } from '../types';

interface ShareModalProps {
  jewelry: JewelryDesign;
  onClose: () => void;
}

const TwitterIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
);
const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"></path></svg>
);
const EmailIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>
);
const LinkIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" /></svg>
);
const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
);

const ShareModal: React.FC<ShareModalProps> = ({ jewelry, onClose }) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = window.location.href;
  const shareText = `Check out this amazing jewelry design from Eterna: "${jewelry.description}"`;

  const handleShare = (platform: 'twitter' | 'facebook' | 'email') => {
    let url = '';
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedText = encodeURIComponent(shareText);

    switch(platform) {
        case 'twitter':
            url = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`;
            break;
        case 'facebook':
            url = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
            break;
        case 'email':
            url = `mailto:?subject=${encodeURIComponent(`Beautiful Jewelry from Eterna`)}&body=${encodedText}%0A%0A${encodedUrl}`;
            window.location.href = url;
            return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    });
  };
  
  return (
    <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-stone-50 rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8 animate-fade-in-up text-center relative" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-stone-200/60 rounded-full text-stone-600 hover:bg-rose-100 hover:text-rose-600 transition z-10">&times;</button>
        
        <h2 className="font-serif text-3xl text-stone-800 mb-2">Share this Design</h2>
        <p className="text-stone-500 mb-6 truncate">"{jewelry.description}"</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <button onClick={() => handleShare('twitter')} className="flex flex-col items-center justify-center gap-2 p-4 bg-white hover:bg-rose-50 border border-stone-200 rounded-lg transition-colors">
                <TwitterIcon className="w-6 h-6 text-[#1DA1F2]" />
                <span className="text-sm font-medium text-stone-700">Twitter</span>
            </button>
            <button onClick={() => handleShare('facebook')} className="flex flex-col items-center justify-center gap-2 p-4 bg-white hover:bg-rose-50 border border-stone-200 rounded-lg transition-colors">
                <FacebookIcon className="w-6 h-6 text-[#1877F2]" />
                <span className="text-sm font-medium text-stone-700">Facebook</span>
            </button>
             <button onClick={() => handleShare('email')} className="flex flex-col items-center justify-center gap-2 p-4 bg-white hover:bg-rose-50 border border-stone-200 rounded-lg transition-colors">
                <EmailIcon className="w-6 h-6 text-stone-500" />
                <span className="text-sm font-medium text-stone-700">Email</span>
            </button>
        </div>

        <div className="relative">
            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400"/>
            <input 
                type="text" 
                readOnly 
                value={shareUrl} 
                className="w-full bg-stone-100 border border-stone-200 rounded-lg p-3 pl-10 text-sm text-stone-600"
            />
            <button 
                onClick={handleCopy}
                className="absolute right-1 top-1 bottom-1 px-4 text-sm font-bold bg-rose-500 text-white rounded-md hover:bg-rose-600 transition-colors"
            >
                {copied ? <CheckIcon className="w-5 h-5"/> : 'Copy'}
            </button>
        </div>

      </div>
    </div>
  );
};

export default ShareModal;
