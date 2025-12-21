import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
    const navigate = useNavigate();
    const plans = [
        {
            name: 'Basic',
            price: '$0',
            period: '/month',
            features: ['Access to basic workouts', 'Community support', 'Basic diet tips'],
            cta: 'Get Started',
            popular: false
        },
        {
            name: 'Pro',
            price: '$29',
            period: '/month',
            features: ['AI Personal Trainer', 'Advanced Analytics', 'Priority Support', 'Custom Meal Plans'],
            cta: 'Subscribe Now',
            popular: true
        },
        {
            name: 'Elite',
            price: '$99',
            period: '/month',
            features: ['1-on-1 Coaching', 'Video Form Review', 'All Pro Features', 'Merch Discounts'],
            cta: 'Go Elite',
            popular: false
        }
    ];

    return (
        <div className="pt-24 pb-12 min-h-screen animate-fade-in">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-black mb-4">Upgrade Your Grind</h1>
                <p className="text-gray-400 text-lg">Choose the plan that fits your ambition.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
                {plans.map((plan, idx) => (
                    <div key={idx} className={`relative bg-white/5 border ${plan.popular ? 'border-primary shadow-[0_0_30px_rgba(57,255,20,0.2)]' : 'border-white/10'} rounded-2xl p-8 backdrop-blur-sm hover:transform hover:-translate-y-2 transition duration-300`}>
                        {plan.popular && (
                            <div className="absolute top-0 right-0 bg-primary text-black font-bold text-xs px-3 py-1 rounded-bl-lg rounded-tr-lg">
                                MOST POPULAR
                            </div>
                        )}
                        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                        <div className="flex items-end gap-1 mb-6">
                            <span className="text-4xl font-black">{plan.price}</span>
                            <span className="text-gray-500 mb-1">{plan.period}</span>
                        </div>

                        <ul className="space-y-4 mb-8">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <div className="bg-primary/20 p-1 rounded-full text-primary">
                                        <Check size={14} />
                                    </div>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button
                            onClick={() => navigate('/payment', { state: { plan } })}
                            className={`w-full py-4 rounded-xl font-bold transition flex items-center justify-center gap-2 ${plan.popular ? 'bg-primary text-black hover:bg-white' : 'bg-white/10 hover:bg-white/20'}`}
                        >
                            {plan.popular && <Star size={18} fill="black" />}
                            {plan.cta}
                        </button>
                    </div>
                ))}
            </div>

            {/* Payment Methods Mock */}
            <div className="mt-20 text-center">
                <p className="text-gray-500 text-sm mb-4 uppercase tracking-widest">Secure Payment Methods</p>
                <div className="flex justify-center gap-6 opacity-50 grayscale hover:grayscale-0 transition duration-500">
                    {/* Simple text placeholders for logos */}
                    <span className="text-2xl font-bold text-blue-500">VISA</span>
                    <span className="text-2xl font-bold text-orange-500">Mastercard</span>
                    <span className="text-2xl font-bold text-blue-700">PayPal</span>
                    <span className="text-2xl font-bold text-black bg-white px-2 rounded">Apple Pay</span>
                </div>
            </div>
        </div>
    );
};

export default Pricing;
