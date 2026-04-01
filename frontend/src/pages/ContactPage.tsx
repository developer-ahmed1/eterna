import React, { useState } from 'react';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In real app, would send to backend
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', message: '' });
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 pt-28 pb-20 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 animate-fade-in-up">
                    <h1 className="font-serif text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-4">
                        Contact Us
                    </h1>
                    <p className="text-lg text-stone-600">
                        We'd love to hear from you. Reach out with any questions or concerns.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        <div className="glassmorphism p-6 rounded-2xl shadow-lg hover-lift">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full text-white">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-stone-800 mb-1">Email</h3>
                                    <a href="mailto:ahmednadeemarain.75@gmail.com" className="text-rose-600 hover:text-rose-700">
                                        ahmednadeemarain.75@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="glassmorphism p-6 rounded-2xl shadow-lg hover-lift">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full text-white">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-stone-800 mb-1">Phone</h3>
                                    <a href="tel:03341209515" className="text-rose-600 hover:text-rose-700">
                                        0334 1209515
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="glassmorphism p-6 rounded-2xl shadow-lg">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full text-white">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-stone-800 mb-1">Business Hours</h3>
                                    <p className="text-stone-600">Mon - Sat: 10AM - 8PM</p>
                                    <p className="text-stone-600">Sunday: Closed</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="glassmorphism p-8 rounded-2xl shadow-lg">
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-6">Send us a Message</h2>

                        {submitted ? (
                            <div className="bg-green-50 border border-green-500 text-green-700 px-6 py-4 rounded-xl text-center">
                                <svg className="w-12 h-12 mx-auto mb-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className="font-semibold">Message sent successfully!</p>
                                <p className="text-sm">We'll get back to you soon.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your Name *"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-none"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        placeholder="Your Email *"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-none"
                                    />
                                </div>
                                <div>
                                    <textarea
                                        placeholder="Your Message *"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                        rows={5}
                                        className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-none resize-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full px-6 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all"
                                >
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
