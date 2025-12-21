import React from 'react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const Trainers = () => {
    // Mock data for display purposes
    const trainers = [
        {
            id: 1,
            name: 'Marcus "The Hulk" Stoic',
            speciality: 'Strength & Hypertrophy',
            bio: 'Former Olympian with 15 years of experience in helping hardgainers pack on serious muscle mass. His philosophy is simple: Lift heavy, eat big.',
            img: 'via.placeholder.com/400x500', // Replace with real images if available
            socials: { instagram: '#', twitter: '#' }
        },
        {
            id: 2,
            name: 'Elena Vance',
            speciality: 'HIIT & Mobility',
            bio: 'Elena specializes in functional fitness and high-intensity interval training. She ensures you are not just strong, but agile and pain-free.',
            img: 'via.placeholder.com/400x500',
            socials: { instagram: '#', linkedin: '#' }
        },
        {
            id: 3,
            name: 'Dr. Liam Chen',
            speciality: 'Rehab & Physiology',
            bio: 'With a PhD in Sports Science, Liam brings a scientific approach to training. Perfect for those recovering from injury or looking to optimize biomechanics.',
            img: 'via.placeholder.com/400x500',
            socials: { twitter: '#', linkedin: '#' }
        },
        {
            id: 4,
            name: 'Sarah Connor',
            speciality: 'CrossFit & Endurance',
            bio: 'Prepare for the unknown. Sarah pushes limits with varying functional movements performed at high intensity. Survival of the fittest.',
            img: 'via.placeholder.com/400x500',
            socials: { instagram: '#' }
        }
    ];

    return (
        <div className="pt-24 pb-12 animate-fade-in">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-black mb-4">MEET THE ELITE</h1>
                <p className="text-gray-400 text-lg">World-class coaches dedicated to your evolution.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
                {trainers.map((trainer) => (
                    <div key={trainer.id} className="group relative overflow-hidden rounded-2xl bg-gray-900 border border-white/10 hover:border-primary transition duration-500">
                        {/* Image Placeholder */}
                        <div className="h-96 bg-gray-800 relative overflow-hidden">
                            {/* In a real app, use <img src={trainer.img} ... /> */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition" />
                            <div className="absolute bottom-0 left-0 w-full p-6 z-20 translate-y-4 group-hover:translate-y-0 transition duration-300">
                                <h3 className="text-2xl font-bold text-white mb-1 uppercase italic">{trainer.name}</h3>
                                <p className="text-primary font-bold text-sm uppercase tracking-wider mb-2">{trainer.speciality}</p>
                                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                                    <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition duration-500 delay-100">
                                        {trainer.bio}
                                    </p>
                                    <div className="flex gap-3 text-white">
                                        {trainer.socials.instagram && <Instagram size={18} className="hover:text-primary cursor-pointer" />}
                                        {trainer.socials.twitter && <Twitter size={18} className="hover:text-primary cursor-pointer" />}
                                        {trainer.socials.linkedin && <Linkedin size={18} className="hover:text-primary cursor-pointer" />}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Trainers;
