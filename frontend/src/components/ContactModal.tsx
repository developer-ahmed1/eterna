
import React from 'react';

interface ContactModalProps {
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-stone-50 rounded-2xl shadow-2xl w-full max-w-md p-8 animate-fade-in-up text-center" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-serif text-3xl text-stone-800 mb-4">Contact Us</h2>
        <p className="text-stone-600 mb-6">We'd love to hear from you. Please reach out with any questions or feedback.</p>
        
        <div className="space-y-4 text-left bg-white/80 p-6 rounded-lg border border-stone-200/80">
            <div>
                <p className="text-sm font-semibold text-rose-500">Email Address</p>
                <a href="mailto:ahmednadeemarain.75@gmail.com" className="text-stone-800 hover:text-rose-600 transition-colors">ahmednadeemarain.75@gmail.com</a>
            </div>
             <div>
                <p className="text-sm font-semibold text-rose-500">Phone Number</p>
                <a href="tel:03341209515" className="text-stone-800 hover:text-rose-600 transition-colors">0334-1209515</a>
            </div>
        </div>
        
        <button 
          onClick={onClose} 
          className="mt-8 px-8 py-3 text-base font-bold text-white bg-rose-500 hover:bg-rose-600 rounded-full transition-transform duration-200 hover:scale-105 shadow-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ContactModal;
