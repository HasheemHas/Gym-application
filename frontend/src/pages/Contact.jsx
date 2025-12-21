import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '../components/UI';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // Simulate sending
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <div className="pt-24 pb-12 animate-fade-in">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-black mb-4">GET IN TOUCH</h1>
                <p className="text-gray-400 text-lg">Questions? Feedback? we're here for you.</p>
            </div>

            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 max-w-6xl">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                                    <Mail />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Email Us</p>
                                    <p className="font-bold">support@gymx.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                                    <Phone />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Call Us</p>
                                    <p className="font-bold">+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                                    <MapPin />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Visit HQ</p>
                                    <p className="font-bold">101 Fitness Blvd, Muscle City, CA</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-primary/20 to-purple-900/20 p-8 rounded-2xl border border-primary/20">
                        <h3 className="text-xl font-bold mb-2">Join the Team</h3>
                        <p className="text-gray-400 mb-4">We are always looking for certified trainers and passionate staff.</p>
                        <button className="text-primary font-bold hover:underline">View Careers &rarr;</button>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                    <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
                    {submitted ? (
                        <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-black mb-4">
                                <Send size={32} />
                            </div>
                            <h4 className="text-2xl font-bold text-green-500 mb-2">Message Sent!</h4>
                            <p className="text-gray-400">We'll get back to you shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">First Name</label>
                                    <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Last Name</label>
                                    <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Email Address</label>
                                <input type="email" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none" required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Message</label>
                                <textarea rows="5" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none" required></textarea>
                            </div>
                            <Button className="w-full py-4">Send Message</Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Contact;
