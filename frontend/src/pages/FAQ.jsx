import React from 'react';
import { HelpCircle, ChevronRight } from 'lucide-react';

const FAQ = () => {
    const faqs = [
        { q: "How does the AI Personal Trainer work?", a: "Our AI uses your biometrics (age, weight, height) and goals to calculate your physiological needs. It then matches these against our extensive exercise and nutrition databases to generate a real-time plan." },
        { q: "Can I cancel my subscription any time?", a: "Absolutely. You can cancel your Pro or Elite subscription at any time through your dashboard settings. You will retain access until the end of your billing cycle." },
        { q: "Do I need special equipment for the workouts?", a: "No! When generating a plan, you can specify your available equipment (e.g., 'No Equipment', 'Dumbbells only', or 'Full Gym')." },
        { q: "Is my payment information secure?", a: "We use bank-level encryption and process all payments through globally trusted gateways. We never store your card details on our servers." },
        { q: "How do I contact my coach?", a: "If you are an Elite member, you can access the 'Groups & Chat' section to start a direct session with your assigned trainer." }
    ];

    return (
        <div className="pt-24 pb-20 min-h-screen container mx-auto px-4 max-w-4xl animate-fade-in">
            <div className="text-center mb-16">
                <HelpCircle size={64} className="text-primary mx-auto mb-4" />
                <h1 className="text-5xl font-black mb-4 tracking-tighter">FREQUENTLY ASKED QUESTIONS</h1>
                <p className="text-gray-400">Everything you need to know about the GymX experience.</p>
            </div>

            <div className="space-y-4">
                {faqs.map((faq, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden group hover:border-primary/50 transition duration-300">
                        <details className="p-6 cursor-pointer">
                            <summary className="flex justify-between items-center list-none font-bold text-lg text-white group-open:text-primary transition">
                                {faq.q}
                                <ChevronRight className="transform transition group-open:rotate-90 text-gray-500" />
                            </summary>
                            <p className="mt-4 text-gray-400 leading-relaxed text-sm">
                                {faq.a}
                            </p>
                        </details>
                    </div>
                ))}
            </div>

            <div className="mt-20 p-8 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-3xl text-center">
                <h3 className="text-2xl font-bold mb-2">Still have questions?</h3>
                <p className="text-gray-400 mb-6">Our support team is available 24/7 to help you break your limits.</p>
                <button className="bg-primary text-black px-8 py-3 rounded-full font-bold hover:bg-white transition">Contact Support</button>
            </div>
        </div>
    );
};

export default FAQ;
