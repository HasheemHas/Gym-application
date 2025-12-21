import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Dumbbell, Zap, Users, ArrowRight, Star, Clock, Check, Calendar } from 'lucide-react';
import { Button, GlassCard } from '../components/UI';

const Home = () => {
    return (
        <div className="overflow-hidden">
            {/* 1. HERO SECTION */}
            <section className="relative min-h-screen flex items-center pt-20">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-4 py-2 bg-white/5 rounded-full border border-primary/20 text-primary text-sm font-bold mb-6 animate-pulse">
                            🔥 #1 RATED FITNESS PLATFORM
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
                            UNLEASH YOUR <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">INNER BEAST</span>
                        </h1>
                        <p className="text-xl text-gray-400 mb-8 max-w-lg">
                            Advanced AI-driven workouts, real-time analytics, and a community of champions. Start your evolution today.
                        </p>
                        <div className="flex gap-4">
                            <Link to="/register"><Button>Join Membership <ArrowRight size={20} /></Button></Link>
                            <Link to="/login"><Button variant="secondary">Member Login</Button></Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="grid grid-cols-2 gap-4">
                            <GlassCard className="translate-y-12 border-l-4 border-l-primary/50">
                                <Activity className="text-primary mb-4" size={40} />
                                <h3 className="text-2xl font-bold">AI Tracking</h3>
                                <p className="text-gray-400">Real-time calorie & metric analysis.</p>
                            </GlassCard>
                            <GlassCard className="border-l-4 border-l-secondary/50">
                                <Dumbbell className="text-secondary mb-4" size={40} />
                                <h3 className="text-2xl font-bold">Pro Workouts</h3>
                                <p className="text-gray-400">Plans designed by elite coaches.</p>
                            </GlassCard>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 2. OUR SERVICES included in this grid */}
            <section className="py-20 bg-surface/50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-primary font-bold tracking-wider uppercase">What We Offer</span>
                        <h2 className="text-4xl font-black mt-2">OUR ELITE SERVICES</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            { title: 'Personal Training', icon: <Users />, desc: '1-on-1 coaching with certified experts.' },
                            { title: 'Group Classes', icon: <Clock />, desc: 'High energy HIIT, Yoga, and Spin classes.' },
                            { title: 'Nutrition Planning', icon: <Activity />, desc: 'AI-generated macros and meal prep guides.' },
                            { title: 'Mobile App', icon: <Zap />, desc: 'Track progress anywhere, anytime.' },
                        ].map((s, i) => (
                            <GlassCard key={i} className="hover:bg-white/5 transition duration-300">
                                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-primary mb-4">
                                    {s.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                                <p className="text-gray-400 text-sm">{s.desc}</p>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. WHY CHOOSE US */}
            <section className="py-20 relative">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-secondary font-bold tracking-wider uppercase">Why Choose Us</span>
                        <h2 className="text-4xl font-black mt-2 mb-6">WE PUSH YOUR LIMITS</h2>
                        <div className="space-y-6">
                            {[
                                'State of the art equipment from Hammer Strength & Rogue',
                                '24/7 Access to all facilities worldwide',
                                'Free Wi-Fi, Saunas, and Hydro-Massage beds',
                                'Certified Trainers available round the clock'
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                                        <Check size={14} />
                                    </div>
                                    <p className="text-lg text-gray-300">{item}</p>
                                </div>
                            ))}
                        </div>
                        <Button className="mt-8">Start Your Journey</Button>
                    </div>
                    <div>
                        {/* Placeholder for an image or visual */}
                        <div className="bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-3xl p-8 aspect-video flex items-center justify-center border border-white/10">
                            <h3 className="text-4xl font-black text-white/20 uppercase text-center">Transform<br />Yourself</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. OUR PLANS */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black">MEMBERSHIP PLANS</h2>
                        <p className="text-gray-400 mt-4">Transparent pricing. No hidden fees.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Starter', price: '$29', features: ['Gym Access', 'Locker Room', 'Free Wi-Fi'] },
                            { name: 'Pro', price: '$59', features: ['All Starter Features', 'Group Classes', '1 Sauna Session/mo', 'AI Diet Plan'], recommended: true },
                            { name: 'Elite', price: '$99', features: ['All Pro Features', 'Unlimited Sauna', 'Personal Trainer (2x/mo)', 'Priority Support'] }
                        ].map((plan, i) => (
                            <div key={i} className={`relative p-8 rounded-3xl border ${plan.recommended ? 'border-primary bg-primary/5' : 'border-white/10 bg-black'} flex flex-col`}>
                                {plan.recommended && <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-black px-4 py-1 rounded-full text-xs font-bold uppercase">Most Popular</div>}
                                <h3 className="text-2xl font-bold">{plan.name}</h3>
                                <div className="text-4xl font-black mt-4 mb-6">{plan.price}<span className="text-lg text-gray-500 font-normal">/mo</span></div>
                                <ul className="space-y-4 mb-8 flex-1">
                                    {plan.features.map((f, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-gray-400">
                                            <Check size={16} className="text-primary" /> {f}
                                        </li>
                                    ))}
                                </ul>
                                <Button variant={plan.recommended ? 'primary' : 'secondary'} className="w-full">Choose {plan.name}</Button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. BOOK A FREE CLASS (CTA) */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="rounded-3xl bg-gradient-to-r from-gray-900 to-black border border-white/10 p-12 relative overflow-hidden text-center">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full"></div>

                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-4xl font-black mb-6">BOOK YOUR FREE TRIAL CLASS</h2>
                            <p className="text-gray-400 mb-8 text-lg">
                                Not sure yet? Come experience the vibe. First session is on us. No credit card required.
                            </p>
                            <form className="flex flex-col md:flex-row gap-4">
                                <input type="text" placeholder="Your Name" className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white focus:outline-none focus:border-primary" />
                                <input type="email" placeholder="Email Address" className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white focus:outline-none focus:border-primary" />
                                <Button>Book Now <Calendar size={18} /></Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. CLIENT REVIEWS */}
            <section className="py-20 bg-surface/30">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-black text-center mb-16">SUCCESS STORIES</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Sarah J.', role: 'Member since 2023', text: 'Lost 15kg in 3 months using the AI Diet plan. The trainers are super supportive!' },
                            { name: 'Mike T.', role: 'Pro Athlete', text: 'The equipment here is top notch. Best facility in the city hands down.' },
                            { name: 'Emily R.', role: 'Yoga Enthusiast', text: 'I love the group classes. The community feel is amazing and knowing I can track everything in the app is a bonus.' }
                        ].map((review, i) => (
                            <GlassCard key={i} className="relative">
                                <div className="flex gap-1 text-yellow-500 mb-4">
                                    {[1, 2, 3, 4, 5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                                </div>
                                <p className="text-gray-300 mb-6 italic">"{review.text}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gray-700"></div>
                                    <div>
                                        <h4 className="font-bold text-sm">{review.name}</h4>
                                        <span className="text-xs text-gray-500">{review.role}</span>
                                    </div>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
