
import React from 'react';

interface PrivacyPolicyModalProps {
  onClose: () => void;
}

const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-stone-50 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] animate-fade-in-up flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b border-stone-200">
            <h2 className="font-serif text-3xl text-stone-800">Privacy Policy</h2>
        </div>
        <div className="p-6 overflow-y-auto text-sm text-stone-600 space-y-4">
          <p><strong>Last Updated: {new Date().toLocaleDateString()}</strong></p>
          <p>Eterna ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how your information is handled when you use our AI Jewelry Designer application.</p>
          
          <h3 className="font-semibold text-stone-800 pt-2">1. Information We Collect</h3>
          <p>We do not collect any personal information, such as your name, email address, or contact details directly. All interactions, including design prompts and image uploads, are processed for the sole purpose of generating jewelry designs and are not stored in association with any personal identifiers.</p>

          <h3 className="font-semibold text-stone-800 pt-2">2. Favourites</h3>
          <p>If you use the "Add to Favourites" feature, the data for your favourited items is stored locally on your device using your browser's `localStorage`. This data is not transmitted to our servers and is only accessible by you on your device.</p>
          
          <h3 className="font-semibold text-stone-800 pt-2">3. Third-Party Services</h3>
          <p>We use Google's Gemini API to power our AI design generation. Your prompts and uploaded images are sent to Google for processing. We recommend you review Google's API Privacy Policy for information on how they handle data.</p>
          
          <h3 className="font-semibold text-stone-800 pt-2">4. Data Security</h3>
          <p>We take reasonable measures to protect the information submitted through our service. However, no internet-based service is 100% secure, and we cannot guarantee the absolute security of your information.</p>
          
          <h3 className="font-semibold text-stone-800 pt-2">5. Changes to This Policy</h3>
          <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>
        </div>
        <div className="p-4 bg-stone-100/80 border-t border-stone-200 text-right">
            <button 
                onClick={onClose} 
                className="px-6 py-2 text-sm font-bold text-white bg-rose-500 hover:bg-rose-600 rounded-full transition-transform duration-200 hover:scale-105"
            >
            Close
            </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyModal;
