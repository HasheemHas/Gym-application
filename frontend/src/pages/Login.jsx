import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Button, GlassCard } from '../components/UI';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await login(email, password);
        if (res.success) navigate('/dashboard');
    };

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
            {/* Visual Side */}
            <div className="hidden md:flex flex-col justify-center p-20 relative overflow-hidden bg-surface">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-black to-gray-900 z-0" />
                <div className="relative z-10">
                    <h1 className="text-5xl font-black mb-6">WELCOME <br />BACK</h1>
                    <p className="text-xl text-gray-400">Continue your journey to greatness.</p>
                </div>
            </div>

            {/* Form Side */}
            <div className="flex items-center justify-center p-8 bg-black">
                <div className="w-full max-w-md">
                    <h2 className="text-3xl font-bold mb-8 text-center">Member Login</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-gray-400 mb-2 text-sm">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-primary transition"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2 text-sm">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-primary transition"
                            />
                        </div>
                        <Button className="w-full">Sign In</Button>
                    </form>
                    <p className="mt-8 text-center text-gray-400">
                        Don't have an account? <Link to="/register" className="text-primary hover:underline">Join Now</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
