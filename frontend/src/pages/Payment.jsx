import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Lock, CheckCircle, Smartphone } from 'lucide-react';
import { GlassCard, Button } from '../components/UI';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const plan = location.state?.plan || { name: 'Pro', price: '$29' }; // Default if accessed directly

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handlePayment = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate payment processing
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            setTimeout(() => {
                navigate('/dashboard');
            }, 3000);
        }, 2000);
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20 pb-12 animate-fade-in">
                <GlassCard className="text-center p-12 max-w-md w-full border-green-500/50">
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-black mx-auto mb-6 shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                        <CheckCircle size={40} />
                    </div>
                    <h2 className="text-3xl font-black mb-4">Payment Successful!</h2>
                    <p className="text-gray-400 mb-6">Welcome to the elite club. Your {plan.name} membership is now active.</p>
                    <p className="text-sm text-gray-500">Redirecting to dashboard...</p>
                </GlassCard>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-12 min-h-screen animate-fade-in">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-black mb-2">SECURE CHECKOUT</h1>
                    <p className="text-gray-400">Complete your upgrade to <span className="text-primary font-bold">{plan.name}</span> membership.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Order Summary */}
                    <div className="space-y-6">
                        <GlassCard>
                            <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Order Summary</h3>
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-gray-300">{plan.name} Plan Membership</span>
                                <span className="font-bold text-white">{plan.price}</span>
                            </div>
                            <div className="flex justify-between items-center mb-4 text-sm text-gray-400">
                                <span>Billing Cycle</span>
                                <span>Monthly</span>
                            </div>
                            <div className="border-t border-white/10 pt-4 mt-4 flex justify-between items-center text-xl font-bold text-primary">
                                <span>Total</span>
                                <span>{plan.price}</span>
                            </div>
                        </GlassCard>

                        <div className="bg-white/5 rounded-xl p-6 border border-white/10 flex items-start gap-4">
                            <Lock className="text-green-500 mt-1" />
                            <div>
                                <h4 className="font-bold text-sm mb-1">Bank-Level Security</h4>
                                <p className="text-xs text-gray-400">Your payment information is encrypted and processed securely. We never store your credit card details.</p>
                            </div>
                        </div>
                    </div>

                    {/* Payment Form */}
                    <GlassCard>
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <CreditCard className="text-primary" /> Payment Details
                        </h3>
                        <form onSubmit={handlePayment} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Cardholder Name</label>
                                <input type="text" placeholder="JOHN DOE" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none placeholder-gray-600" required />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Card Number</label>
                                <div className="relative">
                                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none placeholder-gray-600 font-mono" required maxLength="19" />
                                    <CreditCard className="absolute right-3 top-3 text-gray-500" size={20} />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Expiry Date</label>
                                    <input type="text" placeholder="MM/YY" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none placeholder-gray-600 font-mono" required maxLength="5" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">CVV</label>
                                    <input type="text" placeholder="123" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none placeholder-gray-600 font-mono" required maxLength="3" />
                                </div>
                            </div>

                            <div className="pt-4">
                                <Button className="w-full py-4 text-lg" disabled={loading}>
                                    {loading ? 'Processing...' : `Pay ${plan.price}`}
                                </Button>
                            </div>

                            <div className="flex justify-center items-center gap-4 mt-6 opacity-40 grayscale">
                                <Smartphone size={20} />
                                <span className="font-bold">Apple Pay</span>
                                <span className="font-bold">Google Pay</span>
                            </div>
                        </form>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};

export default Payment;
