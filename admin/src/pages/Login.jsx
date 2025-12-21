import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Lock, Mail, AlertCircle } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });

            if (data.role !== 'admin') {
                setError('Access Denied: Admin privileges required.');
                setLoading(false);
                return;
            }

            localStorage.setItem('user', JSON.stringify(data));
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black italic tracking-tighter mb-2">
                        GYM<span className="text-primary">X</span> <span className="text-white not-italic">ADMIN</span>
                    </h1>
                    <p className="text-gray-500">Secure access for management only.</p>
                </div>

                <div className="bg-surface border border-white/10 p-8 rounded-2xl shadow-2xl">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg mb-6 flex items-center gap-3 animate-fade-in">
                            <AlertCircle size={20} />
                            <p className="text-sm font-bold">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-gray-400 text-sm font-bold mb-2 uppercase tracking-wide">Admin Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-gray-600" size={20} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@gymx.com"
                                    className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-10 text-white focus:border-primary focus:outline-none transition"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-400 text-sm font-bold mb-2 uppercase tracking-wide">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-gray-600" size={20} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-10 text-white focus:border-primary focus:outline-none transition"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-black font-black py-4 rounded-xl hover:bg-white transition flex items-center justify-center gap-2 group disabled:opacity-50"
                        >
                            {loading ? 'Authenticating...' : 'Enter Dashboard'}
                        </button>
                    </form>
                </div>

                <div className="mt-8 text-center">
                    <button
                        onClick={() => window.location.href = 'http://localhost:5173'}
                        className="text-gray-500 text-sm hover:text-white transition"
                    >
                        &larr; Return to main site
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
