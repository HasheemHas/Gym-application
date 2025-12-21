import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { motion } from 'framer-motion';
import AuthContext from '../context/AuthContext';
import { Dumbbell, Menu, X } from 'lucide-react'; // Basic icons

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 w-full z-50 glass-nav"
        >
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group">
                    <Dumbbell className="text-primary transform group-hover:rotate-45 transition-transform" />
                    <span className="text-2xl font-black italic tracking-tighter">
                        GYM<span className="text-primary">X</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-gray-400 hover:text-white transition">Home</Link>
                    <Link to="/pricing" className="text-gray-400 hover:text-white transition">Pricing</Link>
                    <Link to="/shop" className="text-gray-400 hover:text-white transition">Shop</Link>
                    <Link to="/blog" className="text-gray-400 hover:text-white transition">Blog</Link>
                    <Link to="/trainers" className="text-gray-400 hover:text-white transition">Trainers</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" className="text-gray-400 hover:text-white transition">Dashboard</Link>
                            <Link to="/community" className="text-gray-400 hover:text-white transition">Community</Link>
                            <Link to="/chat" className="text-gray-400 hover:text-white transition">Groups & Chat</Link>
                            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-white/10">
                                <span className="text-sm font-bold text-primary">{user.name}</span>
                                <button onClick={handleLogout} className="text-xs bg-white/10 px-3 py-1 rounded hover:bg-red-500 hover:text-white transition">Logout</button>
                            </div>
                        </>
                    ) : (
                        <div className="flex gap-4">
                            <Link to="/login" className="text-white font-medium hover:text-primary transition px-4 py-2">Login</Link>
                            <Link to="/register" className="bg-primary text-black font-bold px-6 py-2 rounded-full hover:bg-white transition shadow-[0_0_15px_rgba(57,255,20,0.4)]">
                                Join Now
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
