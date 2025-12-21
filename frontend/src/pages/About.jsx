import React from 'react';
import { Target, Award, Users, Heart } from 'lucide-react';

const About = () => {
    return (
        <div className="pt-24 pb-12 animate-fade-in">
            {/* Hero */}
            <div className="text-center mb-16 relative">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[100px] rounded-full -z-10" />
                <h1 className="text-5xl font-black mb-4">OUR STORY</h1>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">We started with a single squat rack and a dream. Now we're a global movement.</p>
            </div>

            {/* Mission / Vision */}
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center mb-24">
                <div>
                    <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                        <Target className="text-primary" /> Our Mission
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                        GymX was founded on the belief that fitness should be accessible, data-driven, and community-focused. We don't just provide equipment; we provide the blueprint for your transformation.
                    </p>
                    <p className="text-gray-300 text-lg leading-relaxed">
                        We leverage cutting-edge AI technology to democratize personal training, making elite-level coaching available to everyone, regardless of their budget or location.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/10">
                        <h3 className="text-4xl font-black text-white mb-2">10k+</h3>
                        <p className="text-gray-500 text-sm uppercase font-bold">Members</p>
                    </div>
                    <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/10">
                        <h3 className="text-4xl font-black text-white mb-2">50+</h3>
                        <p className="text-gray-500 text-sm uppercase font-bold">Locations</p>
                    </div>
                    <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/10">
                        <h3 className="text-4xl font-black text-white mb-2">98%</h3>
                        <p className="text-gray-500 text-sm uppercase font-bold">Success Rate</p>
                    </div>
                    <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/10">
                        <h3 className="text-4xl font-black text-white mb-2">24/7</h3>
                        <p className="text-gray-500 text-sm uppercase font-bold">Support</p>
                    </div>
                </div>
            </div>

            {/* Values */}
            <div className="bg-white/5 py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">OUR CORE VALUES</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-primary text-black rounded-2xl mx-auto flex items-center justify-center mb-6">
                                <Award size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Excellence</h3>
                            <p className="text-gray-400">We don't settle for average. Neither should you. We strive for perfection in every rep, every meal, and every interaction.</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-secondary text-black rounded-2xl mx-auto flex items-center justify-center mb-6">
                                <Users size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Community</h3>
                            <p className="text-gray-400">Iron sharpens iron. We fostered an environment where members uplift and push each other to break barriers.</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-purple-500 text-black rounded-2xl mx-auto flex items-center justify-center mb-6">
                                <Heart size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Passion</h3>
                            <p className="text-gray-400">Fitness isn't a chore; it's a lifestyle. We are passionate about health and helping you live your best life.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
