import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
    const articles = [
        {
            id: 1,
            title: 'The Science of Hypertrophy: How to Build Muscle Fast',
            category: 'Training',
            image: 'via.placeholder.com/800x400',
            excerpt: 'Understanding the mechanisms of muscle growth is key to optimizing your training plan. Learn about mechanical tension, metabolic stress, and muscle damage.',
            author: 'Dr. Mike Stone',
            date: 'Oct 12, 2023'
        },
        {
            id: 2,
            title: 'Top 10 Superfoods for Recovery',
            category: 'Nutrition',
            image: 'via.placeholder.com/800x400',
            excerpt: 'Recovery is where the growth happens. Discover the best foods to eat post-workout to speed up repair and reduce soreness.',
            author: 'Sarah Fit',
            date: 'Oct 08, 2023'
        },
        {
            id: 3,
            title: 'Mindset Mastery: Staying Motivated',
            category: 'Lifestyle',
            image: 'via.placeholder.com/800x400',
            excerpt: 'Motivation is fleeting; discipline is forever. Here are 5 psychological tricks to keep you showing up to the gym day after day.',
            author: 'John Doe',
            date: 'Sep 25, 2023'
        }
    ];

    return (
        <div className="pt-24 pb-12 animate-fade-in">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-black mb-4">THE GYM<span className="text-primary">X</span> BLOG</h1>
                <p className="text-gray-400 text-lg">Expert advice on training, nutrition, and lifestyle.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article) => (
                    <article key={article.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition duration-300 group">
                        <div className="h-48 bg-gray-800 relative">
                            {/* Placeholder for real image */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-600 bg-gray-900">
                                <span className="text-2xl font-bold opacity-20">{article.category}</span>
                            </div>
                            <div className="absolute top-4 left-4 bg-primary text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
                                {article.category}
                            </div>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                                <span className="flex items-center gap-1"><Calendar size={12} /> {article.date}</span>
                                <span className="flex items-center gap-1"><User size={12} /> {article.author}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition">{article.title}</h3>
                            <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                                {article.excerpt}
                            </p>
                            <button className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                                Read More <ArrowRight size={14} />
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default Blog;
