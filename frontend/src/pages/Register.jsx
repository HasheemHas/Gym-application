import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { User, Mail, Lock, Calendar, FileText, AlertCircle, ChevronRight, Check, ArrowLeft, UploadCloud } from 'lucide-react';

const Register = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        age: '',
        aadharCard: 'Attached',
        additionalDoc: 'Not Provided'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleNext = () => {
        if (!formData.name || !formData.email || !formData.age || !formData.password) {
            setError('Please fill in all account details.');
            return;
        }
        if (parseInt(formData.age) <= 15) {
            setError('Registration failed: You must be older than 15 years.');
            return;
        }
        setError('');
        setStep(2);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const res = await register(formData);
        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.message);
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center p-4">
            <div className="max-w-xl w-full bg-surface border border-white/10 p-10 rounded-[2.5rem] shadow-2xl animate-fade-in relative overflow-hidden">
                {/* Progress Bar */}
                <div className="flex items-center justify-center gap-4 mb-10">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${step >= 1 ? 'bg-primary text-black' : 'bg-white/10 text-gray-400'}`}>1</div>
                    <div className={`flex-1 h-1 rounded-full ${step === 2 ? 'bg-primary' : 'bg-white/10'}`}></div>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${step === 2 ? 'bg-primary text-black' : 'bg-white/10 text-gray-400'}`}>2</div>
                </div>

                <div className="text-center mb-10">
                    <h2 className="text-4xl font-black italic tracking-tighter mb-2">
                        {step === 1 ? 'CREATE ACCOUNT' : 'VERIFY IDENTITY'}
                    </h2>
                    <p className="text-gray-400">
                        {step === 1 ? 'Step 1: Your basic information' : 'Step 2: Identity & Documents'}
                    </p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-2xl mb-8 flex items-center gap-3 animate-shake">
                        <AlertCircle size={20} />
                        <p className="text-sm font-bold">{error}</p>
                    </div>
                )}

                {step === 1 ? (
                    /* Step 1: Account Info */
                    <div className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="relative">
                                <label className="text-[10px] uppercase font-black text-gray-500 ml-4 mb-1 block">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-3.5 text-gray-500" size={18} />
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-black/40 border border-white/10 rounded-2xl py-3.5 px-11 text-white focus:border-primary focus:outline-none transition-all"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="relative">
                                <label className="text-[10px] uppercase font-black text-gray-500 ml-4 mb-1 block">Your Age</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-3.5 text-gray-500" size={18} />
                                    <input
                                        type="number"
                                        placeholder="Min 16"
                                        value={formData.age}
                                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                        className="w-full bg-black/40 border border-white/10 rounded-2xl py-3.5 px-11 text-white focus:border-primary focus:outline-none transition-all"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-4 mb-1 block">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-3.5 text-gray-500" size={18} />
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl py-3.5 px-11 text-white focus:border-primary focus:outline-none transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-4 mb-1 block">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-3.5 text-gray-500" size={18} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl py-3.5 px-11 text-white focus:border-primary focus:outline-none transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleNext}
                            className="w-full bg-white text-black font-black py-4 rounded-2xl hover:bg-primary transition shadow-xl flex items-center justify-center gap-2 group mt-8"
                        >
                            CONTINUE TO DOCUMENTS <ChevronRight size={18} className="group-hover:translate-x-1 transition" />
                        </button>
                    </div>
                ) : (
                    /* Step 2: Verification */
                    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
                        <div className="grid grid-cols-1 gap-4">
                            {/* Aadhar Upload */}
                            <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:border-primary/50 transition">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                                            <FileText size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white">Aadhar Card</h4>
                                            <p className="text-[10px] text-gray-500 uppercase font-black">Mandatory Document</p>
                                        </div>
                                    </div>
                                    <Check className="text-primary" size={20} />
                                </div>
                                <div className="border-2 border-dashed border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 bg-black/20 group cursor-pointer hover:bg-black/40 transition">
                                    <UploadCloud className="text-gray-600 group-hover:text-primary transition" />
                                    <span className="text-xs text-gray-500">Tap to upload scan/photo</span>
                                </div>
                            </div>

                            {/* Additional Docs */}
                            <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:border-blue-500/50 transition">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                                            <UploadCloud size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white">Additional Documents</h4>
                                            <p className="text-[10px] text-gray-500 uppercase font-black">Medical / Insurance (Optional)</p>
                                        </div>
                                    </div>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Insurance Policy Name (Optional)"
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl py-3 px-4 text-xs text-white focus:border-blue-500 focus:outline-none mb-3"
                                />
                                <div className="border-2 border-dashed border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 bg-black/20 hover:bg-black/40 cursor-pointer transition">
                                    <span className="text-xs text-gray-500">Upload PDF / Image</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="flex-1 bg-white/5 text-white font-bold py-4 rounded-2xl hover:bg-white/10 transition border border-white/10 flex items-center justify-center gap-2"
                            >
                                <ArrowLeft size={18} /> BACK
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-[2] bg-primary text-black font-black py-4 rounded-2xl hover:bg-white transition shadow-[0_0_20px_rgba(57,255,20,0.3)] disabled:opacity-50"
                            >
                                {loading ? 'CREATING ACCOUNT...' : 'FINISH REGISTRATION'}
                            </button>
                        </div>
                    </form>
                )}

                <p className="text-center text-sm text-gray-500 mt-10">
                    Already a GymX member? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
