import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Share2 } from 'lucide-react';

const Community = () => {
    const [posts, setPosts] = useState([
        { id: 1, user: 'Alex Fit', role: 'Pro Member', content: 'Just hit a new PR on deadlift! 200kg for 3 reps. The AI plan is working wonders. 💪', likes: 24, comments: 5, time: '2h ago' },
        { id: 2, user: 'Sarah Lift', role: 'Trainer', content: 'Tip of the day: Don’t skip your warmup. 5 mins of mobility work can save you months of injury rehab.', likes: 45, comments: 12, time: '5h ago' },
        { id: 3, user: 'Mike Gainz', role: 'Member', content: 'Anyone used the new pre-workout? Is it worth it?', likes: 8, comments: 15, time: '1d ago' },
    ]);

    return (
        <div className="pt-24 pb-12 max-w-3xl mx-auto animate-fade-in">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-black mb-2">COMMUNITY</h1>
                <p className="text-gray-400">Connect, Share, and Grow Together</p>
            </div>

            {/* Create Post */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
                <textarea
                    className="w-full bg-black/20 rounded-xl p-4 text-white focus:outline-none focus:ring-1 focus:ring-primary mb-4"
                    placeholder="Share your progress or ask a question..."
                    rows="3"
                ></textarea>
                <div className="flex justify-end">
                    <button className="bg-primary text-black px-6 py-2 rounded-lg font-bold hover:bg-white transition">Post</button>
                </div>
            </div>

            {/* Feed */}
            <div className="space-y-6">
                {posts.map(post => (
                    <div key={post.id} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-tr from-primary to-blue-500 rounded-full flex items-center justify-center font-bold text-black">
                                {post.user[0]}
                            </div>
                            <div>
                                <h4 className="font-bold">{post.user}</h4>
                                <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">{post.role}</span>
                                <span className="text-xs text-gray-500 ml-2">• {post.time}</span>
                            </div>
                        </div>
                        <p className="text-gray-200 mb-6 leading-relaxed">
                            {post.content}
                        </p>
                        <div className="flex gap-6 border-t border-white/5 pt-4">
                            <button className="flex items-center gap-2 text-gray-400 hover:text-primary transition">
                                <ThumbsUp size={18} /> <span>{post.likes}</span>
                            </button>
                            <button className="flex items-center gap-2 text-gray-400 hover:text-white transition">
                                <MessageSquare size={18} /> <span>{post.comments}</span>
                            </button>
                            <button className="flex items-center gap-2 text-gray-400 hover:text-white transition ml-auto">
                                <Share2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Community;
