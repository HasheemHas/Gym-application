import React from 'react';
import { Play, Clock, Star, Zap } from 'lucide-react';

const VideoLibrary = () => {
    const videos = [
        { id: 1, title: "Mastering the Deadlift", duration: "12:05", category: "Strength", level: "Intermediate", thumbnail: "https://images.unsplash.com/photo-1541534741688-6078c65b5a33?q=80&w=800&auto=format&fit=crop" },
        { id: 2, title: "15-Min HIIT Burn", duration: "15:30", category: "HIIT", level: "Beginner", thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop" },
        { id: 3, title: "Perfect Bench Press Form", duration: "08:45", category: "Strength", level: "All Levels", thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop" },
        { id: 4, title: "Yoga for Recovery", duration: "20:00", category: "Mobility", level: "Beginner", thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop" },
        { id: 5, title: "Advanced Back Day", duration: "25:12", category: "Strength", level: "Advanced", thumbnail: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=800&auto=format&fit=crop" },
        { id: 6, title: "Nutrition: Meal Prep 101", duration: "18:22", category: "Nutrition", level: "All Levels", thumbnail: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop" },
    ];

    return (
        <div className="pt-24 pb-12 container mx-auto px-4 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                <div>
                    <h1 className="text-5xl font-black mb-2 tracking-tighter">VIDEO <span className="text-primary italic">LIBRARY</span></h1>
                    <p className="text-gray-400">Exclusive training content for GymX members.</p>
                </div>
                <div className="flex gap-2">
                    {['All', 'Strength', 'HIIT', 'Mobility', 'Nutrition'].map(f => (
                        <button key={f} className={`px-4 py-2 rounded-full text-xs font-bold transition ${f === 'All' ? 'bg-primary text-black' : 'bg-white/5 hover:bg-white/10 text-gray-400'}`}>
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {videos.map((vid) => (
                    <div key={vid.id} className="group relative overflow-hidden rounded-3xl bg-surface border border-white/10 hover:border-primary/50 transition-all duration-500">
                        {/* Thumbnail */}
                        <div className="aspect-video relative overflow-hidden">
                            <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-black scale-0 group-hover:scale-100 transition-transform duration-500 shadow-[0_0_30px_rgba(57,255,20,0.5)]">
                                    <Play fill="black" />
                                </div>
                            </div>
                            <div className="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded text-[10px] font-mono text-white flex items-center gap-1">
                                <Clock size={10} /> {vid.duration}
                            </div>
                            <div className="absolute top-3 left-3 flex gap-2">
                                <span className="bg-primary/90 text-black px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter">{vid.category}</span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition">{vid.title}</h3>
                            <div className="flex items-center justify-between text-xs text-gray-500">
                                <span className="flex items-center gap-1 border border-white/10 px-2 py-1 rounded uppercase tracking-widest">{vid.level}</span>
                                <div className="flex gap-1">
                                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-16 bg-gradient-to-r from-primary/10 via-transparent to-transparent p-12 rounded-[3rem] border border-white/5 relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
                        <Zap className="text-primary" /> LVL UP YOUR FORM
                    </h2>
                    <p className="text-gray-400 mb-8">New videos added every week by international fitness celebrities. Subscribe to our newsletter to get notified.</p>
                    <div className="flex gap-2">
                        <input type="email" placeholder="Enter your email" className="bg-black/50 border border-white/10 rounded-full px-6 py-3 flex-1 focus:border-primary focus:outline-none" />
                        <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-primary transition">SUBSCRIBE</button>
                    </div>
                </div>
                <div className="absolute -right-20 -bottom-20 opacity-5 grayscale group-hover:grayscale-0 transition duration-1000">
                    <Zap size={400} />
                </div>
            </div>
        </div>
    );
};

export default VideoLibrary;
