
import React, { useState } from 'react';
import type { JewelryDesign } from '../types';

interface OrderModalProps {
  jewelry: JewelryDesign;
  onClose: () => void;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const OrderModal: React.FC<OrderModalProps> = ({ jewelry, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    specialInstructions: ''
  });

  const [paymentScreenshot, setPaymentScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [error, setError] = useState('');

  const advancePercentage = 20;
  const advanceAmount = Math.round(jewelry.price * (advancePercentage / 100));
  const easypaisaNumber = '03350134115';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPaymentScreenshot(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!paymentScreenshot) {
      setError('Please upload your Easypaisa payment screenshot');
      return;
    }

    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('customerInfo', JSON.stringify(formData));
      formDataToSend.append('jewelry', JSON.stringify(jewelry));
      formDataToSend.append('paymentScreenshot', paymentScreenshot);

      const response = await fetch(`${API_URL}/orders/create`, {
        method: 'POST',
        body: formDataToSend
      });

      const data = await response.json();

      if (data.success) {
        setOrderNumber(data.order.orderNumber);
        setIsSubmitted(true);
      } else {
        setError(data.message || 'Failed to submit order. Please try again.');
      }
    } catch (err) {
      console.error('Order submission error:', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4 modal-backdrop" onClick={onClose}>
      <div className="bg-gradient-to-br from-white via-rose-50/30 to-purple-50/30 rounded-3xl shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-y-auto modal-content border border-white/50"
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: 'translateZ(50px)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)',
        }}>
        {!isSubmitted ? (
          <div className="flex flex-col lg:flex-row">
            {/* Image Column */}
            <div className="lg:w-2/5 p-6 sm:p-8 flex items-center justify-center bg-gradient-to-br from-amber-50/50 via-rose-50/50 to-purple-50/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-300/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-300/20 rounded-full blur-3xl"></div>
              <div className="aspect-square w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl hover-lift relative z-10 border-2 border-white/50">
                <img src={jewelry.images.front} alt={jewelry.description} className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:w-3/5 p-6 sm:p-8 flex flex-col">
              <div className="mb-6">
                <h2 className="font-serif text-4xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-purple-600 mb-2">Complete Your Order</h2>
                <p className="text-stone-600 text-sm">Fill in your details for delivery</p>
              </div>

              {/* Jewelry Summary Card */}
              <div className="glassmorphism rounded-2xl p-5 mb-6 border border-white/40 hover-lift">
                <p className="font-serif text-xl font-bold text-stone-800 mb-1">{jewelry.description}</p>
                <p className="text-sm text-stone-600 capitalize mb-3">{jewelry.material} {jewelry.jewelryType} • Size {jewelry.size}</p>

                <div className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-600">Jewelry Price</span>
                    <span className="font-bold text-stone-800">{jewelry.price} PKR</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pb-2 border-b border-stone-200">
                    <span className="text-rose-600 font-semibold">20% Advance Payment</span>
                    <span className="font-bold text-rose-600 text-lg">{advanceAmount} PKR</span>
                  </div>
                  <div className="text-xs text-stone-500 pt-1">
                    Remaining balance: {jewelry.price - advanceAmount} PKR (Cash on Delivery)
                  </div>
                </div>
              </div>

              {/* Payment Instructions */}
              <div className="bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-rose-200 rounded-2xl p-5 mb-6 animate-fade-in">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">💳</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-stone-800 mb-1">Payment Instructions</h3>
                    <ol className="text-sm text-stone-700 space-y-1.5">
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-rose-500">1.</span>
                        <span>Send <strong className="text-rose-600">{advanceAmount} PKR</strong> advance payment to Easypaisa</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-rose-500">2.</span>
                        <div className="flex-1">
                          <span>Easypaisa Number: </span>
                          <strong className="text-lg text-rose-600 font-mono">{easypaisaNumber}</strong>
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-rose-500">3.</span>
                        <span>Take a screenshot of the payment confirmation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-rose-500">4.</span>
                        <span>Upload the screenshot below and submit your order</span>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="flex-grow flex flex-col space-y-4">
                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name *"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="p-3 bg-white/70 border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none transition-all shadow-sm hover:shadow-md"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="p-3 bg-white/70 border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none transition-all shadow-sm hover:shadow-md"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number * (e.g. 03001234567)"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="p-3 bg-white/70 border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none transition-all shadow-sm hover:shadow-md"
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City *"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="p-3 bg-white/70 border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none transition-all shadow-sm hover:shadow-md"
                  />
                </div>

                <input
                  type="text"
                  name="address"
                  placeholder="Complete Delivery Address *"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="p-3 bg-white/70 border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none transition-all shadow-sm hover:shadow-md"
                />

                <textarea
                  name="specialInstructions"
                  placeholder="Special Instructions (optional)"
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  rows={3}
                  className="p-3 bg-white/70 border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none transition-all resize-none shadow-sm hover:shadow-md"
                />

                {/* Screenshot Upload */}
                <div className="border-2 border-dashed border-rose-300 rounded-2xl p-4 bg-rose-50/30 hover:bg-rose-50/50 transition-all">
                  <label htmlFor="screenshot" className="block cursor-pointer">
                    <div className="flex flex-col items-center justify-center">
                      {screenshotPreview ? (
                        <div className="relative w-full max-w-xs">
                          <img src={screenshotPreview} alt="Payment screenshot" className="rounded-xl shadow-lg w-full" />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              setPaymentScreenshot(null);
                              setScreenshotPreview(null);
                            }}
                            className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-rose-600 shadow-lg"
                          >
                            ×
                          </button>
                        </div>
                      ) : (
                        <>
                          <svg className="w-12 h-12 text-rose-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                          <p className="text-rose-600 font-semibold mb-1">Upload Payment Screenshot *</p>
                          <p className="text-xs text-stone-500">Click to browse • Max 5MB</p>
                        </>
                      )}
                    </div>
                    <input
                      id="screenshot"
                      type="file"
                      accept="image/*"
                      onChange={handleScreenshotChange}
                      required
                      className="hidden"
                    />
                  </label>
                </div>

                {error && (
                  <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-end items-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-3 text-sm font-bold text-stone-600 bg-stone-200 hover:bg-stone-300 rounded-full transition-all shadow-sm hover:shadow-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 text-sm font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-full transition-all shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Order ✨'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div className="text-center p-12 flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center mb-6 animate-scale-in shadow-2xl">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <h2 className="font-serif text-4xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-3">Order Confirmed! 🎉</h2>
            <div className="glassmorphism rounded-2xl p-6 mb-6 max-w-md">
              <p className="text-stone-600 mb-2">Your order has been successfully submitted!</p>
              <div className="bg-white/60 rounded-xl p-4 mt-4">
                <p className="text-sm text-stone-500 mb-1">Your Order Number</p>
                <p className="text-2xl font-bold font-mono text-rose-600">{orderNumber}</p>
              </div>
            </div>
            <p className="text-stone-600 max-w-md mx-auto mb-2">
              We'll verify your payment and send you a confirmation email shortly.
            </p>
            <p className="text-sm text-stone-500 mb-6">Check your email for order details and tracking information.</p>
            <div className="flex gap-3">
              <a
                href={`/track?order=${orderNumber}`}
                className="inline-block px-6 py-3 text-sm font-bold text-rose-600 bg-rose-100 hover:bg-rose-200 rounded-full transition-all shadow-md hover:shadow-lg"
              >
                Track Order
              </a>
              <button
                onClick={onClose}
                className="px-8 py-3 text-sm font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-full transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderModal;
