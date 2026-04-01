import React from 'react';

const TermsPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 pt-28 pb-20 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 animate-fade-in-up">
                    <h1 className="font-serif text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-4">
                        Terms & Conditions
                    </h1>
                    <p className="text-lg text-stone-600">
                        Last updated: November 2024
                    </p>
                </div>

                <div className="glassmorphism p-8 rounded-2xl shadow-lg space-y-8">
                    <section>
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">1. Acceptance of Terms</h2>
                        <p className="text-stone-700 leading-relaxed">
                            By accessing and using Eterna AI Jewelry Designer, you accept and agree to be bound by the terms and provisions of this agreement.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">2. Orders & Payment</h2>
                        <ul className="list-disc list-inside space-y-2 text-stone-700">
                            <li>A 20% advance payment is required for all orders</li>
                            <li>Remaining balance is payable on delivery (Cash on Delivery)</li>
                            <li>Payment must be made to the provided Easypaisa account</li>
                            <li>Payment screenshot is required for order confirmation</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">3. AI-Generated Designs</h2>
                        <ul className="list-disc list-inside space-y-2 text-stone-700">
                            <li>AI design generation is limited to 5 attempts per 24 hours</li>
                            <li>Generated designs are unique and may vary from the final product</li>
                            <li>Design images are for representation purposes</li>
                            <li>Actual jewelry will closely match AI-generated designs</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">4. Shipping & Delivery</h2>
                        <ul className="list-disc list-inside space-y-2 text-stone-700">
                            <li>Standard delivery: 5-7 business days</li>
                            <li>Custom AI designs: 7-10 business days</li>
                            <li>Delivery charges may apply based on location</li>
                            <li>Customer must provide accurate delivery address</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">5. Returns & Exchanges</h2>
                        <ul className="list-disc list-inside space-y-2 text-stone-700">
                            <li>30-day return policy for catalog items</li>
                            <li>Custom AI-generated jewelry is non-returnable</li>
                            <li>Items must be in original condition with tags</li>
                            <li>Return shipping costs are customer's responsibility</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">6. Warranty</h2>
                        <p className="text-stone-700 leading-relaxed">
                            All jewelry comes with a 6-month warranty against manufacturing defects. Warranty does not cover normal wear and tear, misuse, or damage from accidents.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">7. Privacy</h2>
                        <p className="text-stone-700 leading-relaxed">
                            Your personal information and payment details are kept confidential and used only for order processing and delivery purposes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">8. Contact Information</h2>
                        <p className="text-stone-700">
                            For questions about these terms, please contact us at:
                        </p>
                        <p className="text-rose-600 font-semibold mt-2">
                            Email: ahmednadeemarain.75@gmail.com<br />
                            Phone: 0334 1209515
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default TermsPage;
