import { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { GlassCard, Button } from '../components/UI';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { User, Activity, Zap, Clock, CirclePlay, CircleCheck, AlertTriangle, Calendar, Download } from 'lucide-react';
import AIPlanRenderer from '../components/AIPlanRenderer';
import { useNavigate } from 'react-router-dom';

const calorieData = [
    { name: 'Mon', cal: 1800 }, { name: 'Tue', cal: 2100 }, { name: 'Wed', cal: 1950 },
    { name: 'Thu', cal: 2400 }, { name: 'Fri', cal: 2200 }, { name: 'Sat', cal: 2600 }, { name: 'Sun', cal: 1600 },
];

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [generatedPlan, setGeneratedPlan] = useState(null);
    const [loadingAI, setLoadingAI] = useState(false);
    const [attendance, setAttendance] = useState([]);
    const [checkedIn, setCheckedIn] = useState(false);
    const [aiError, setAiError] = useState('');

    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return;
            const { data } = await axios.get('http://localhost:5000/api/attendance', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setAttendance(data);
            const today = new Date().toLocaleDateString();
            const hasCheckedInToday = data.some(record => new Date(record.date).toLocaleDateString() === today && !record.checkOut);
            setCheckedIn(hasCheckedInToday);
        } catch (error) {
            console.error('Attendance fetch error');
        }
    };

    const handleAttendance = async () => {
        try {
            const token = localStorage.getItem('token');
            const endpoint = checkedIn ? 'checkout' : 'checkin';
            await axios.post(`http://localhost:5000/api/attendance/${endpoint}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCheckedIn(!checkedIn);
            fetchAttendance();
        } catch (error) {
            console.error('Attendance action failed');
        }
    };

    const handleGenerateAI = async (type) => {
        setLoadingAI(true);
        setGeneratedPlan(null);
        setAiError('');

        try {
            const endpoint = type === 'diet' ? 'diet' : type === 'workout' ? 'workout' : 'analyze';
            const payload = type === 'diet'
                ? { age: user?.age || 25, weight: 70, height: 175, goal: 'gain' }
                : type === 'workout'
                    ? { equipment: 'Dumbbells', time: '45 mins', goal: 'Muscle Gain' }
                    : { currentWeight: 80.2, targetWeight: 75, daysActive: 12, consistency: 85 };

            // Adding a small timeout to simulate real thinking
            await new Promise(r => setTimeout(r, 800));

            const { data } = await axios.post(`http://localhost:5000/api/ai/${endpoint}`, payload);
            setGeneratedPlan({ type, data });
        } catch (error) {
            console.error('AI Error:', error);
            setAiError(error.response?.data?.message || 'AI Backend Unreachable. Please ensure the Node.js server is running on port 5000.');
        }
        setLoadingAI(false);
    };

    const downloadPlanAsExcel = () => {
        if (!generatedPlan) return;

        const data = generatedPlan.data;
        let csvContent = "data:text/csv;charset=utf-8,";

        if (generatedPlan.type === 'diet') {
            csvContent += "Category,Details\n";
            csvContent += `Daily Calories,${data.dailyCalories}\n`;
            csvContent += `Protein,${data.macros.protein}\n`;
            csvContent += `Carbs,${data.macros.carbs}\n`;
            csvContent += `Fats,${data.macros.fats}\n\n`;
            csvContent += "Meal,Items\n";
            data.meals.forEach(m => {
                csvContent += `${m.time},"${m.items.join(', ')}"\n`;
            });
        } else if (generatedPlan.type === 'workout') {
            csvContent += "Exercise,Sets,Reps,Notes\n";
            data.routine.forEach(r => {
                csvContent += `${r.exercise},${r.sets},${r.reps},"${r.notes}"\n`;
            });
        } else {
            csvContent += "Timeframe,Prediction,Confidence\n";
            data.projections.forEach(p => {
                csvContent += `${p.timeframe},${p.prediction},${p.confidence}\n`;
            });
        }

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `GymX_AI_${generatedPlan.type}_Plan.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="pt-24 pb-12 min-h-screen container mx-auto px-4">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-end mb-12 animate-fade-in gap-6">
                <div>
                    <h1 className="text-6xl font-black mb-2 tracking-tighter">DASHBOARD</h1>
                    <p className="text-gray-400 text-xl font-medium">Welcome back, <span className="text-primary font-bold">{user?.name}</span>. Ready to grind?</p>
                </div>
                <div className="flex gap-4 items-center">
                    <button
                        onClick={handleAttendance}
                        className={`px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 shadow-xl ${checkedIn ? 'bg-red-500/10 text-red-500 border border-red-500/30 hover:bg-red-500 hover:text-white' : 'bg-primary text-black hover:bg-white hover:scale-105 active:scale-95'}`}
                    >
                        {checkedIn ? 'Stop Session' : 'Punch In'}
                    </button>
                    <div className="px-6 py-4 bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center min-w-[120px]">
                        <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">Status</span>
                        <span className="text-green-400 font-bold text-sm flex items-center gap-2 italic">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_#4ade80]" />
                            ONLINE
                        </span>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Workouts', val: '12', color: 'primary', icon: <Activity size={28} /> },
                    { label: 'Total Burn', val: '14,240', color: 'secondary', icon: <Zap size={28} /> },
                    { label: 'Video Access', val: 'PRO PLAN', color: 'blue-500', icon: <CirclePlay size={28} />, action: () => navigate('/videos') },
                    { label: 'Weight', val: '80.2 kg', color: 'orange-500', icon: <User size={28} /> }
                ].map((stat, i) => (
                    <GlassCard key={i} className={`flex items-center gap-5 cursor-pointer hover:border-${stat.color}/50 group transition-all duration-500`} onClick={stat.action}>
                        <div className={`p-4 bg-${stat.color}/10 text-${stat.color} rounded-2xl group-hover:scale-110 transition`}>{stat.icon}</div>
                        <div>
                            <p className="text-gray-500 font-bold text-[10px] uppercase tracking-widest">{stat.label}</p>
                            <h3 className="text-2xl font-black tracking-tight">{stat.val}</h3>
                        </div>
                    </GlassCard>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Graph */}
                <div className="lg:col-span-8 space-y-8">
                    <GlassCard className="min-h-[450px] p-8">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-2xl font-bold flex items-center gap-3 italic"><Activity size={24} className="text-primary" /> Performance Delta</h3>
                            <div className="flex gap-2">
                                <button className="px-3 py-1 bg-primary text-black text-[10px] font-black rounded-lg">7D</button>
                                <button className="px-3 py-1 bg-white/5 text-gray-500 text-[10px] font-black rounded-lg">30D</button>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={calorieData}>
                                <defs><linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#39FF14" stopOpacity={0.8} /><stop offset="95%" stopColor="#39FF14" stopOpacity={0} /></linearGradient></defs>
                                <CartesianGrid strokeDasharray="5 5" stroke="#222" vertical={false} />
                                <XAxis dataKey="name" stroke="#444" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#444" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '15px' }} />
                                <Area type="monotone" dataKey="cal" stroke="#39FF14" strokeWidth={4} fill="url(#colorCal)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </GlassCard>

                    <GlassCard className="p-8">
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <Clock className="text-blue-400" /> Recent Activity Logs
                        </h3>
                        <div className="space-y-4">
                            {attendance.length > 0 ? attendance.slice(0, 3).map((record, i) => (
                                <div key={i} className="flex justify-between items-center bg-black/40 p-5 rounded-3xl border border-white/5 group hover:border-primary/20 transition">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary/10 transition">
                                            <Calendar size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-white uppercase tracking-tighter">{new Date(record.date).toDateString()}</p>
                                            <p className="text-xs text-gray-500 italic">Check-in: <span className="text-gray-300 font-mono">{record.checkIn}</span></p>
                                        </div>
                                    </div>
                                    <div className="bg-primary/20 px-3 py-1 rounded-full text-primary text-[10px] font-black tracking-widest uppercase">Verified</div>
                                </div>
                            )) : (
                                <div className="text-center py-10 opacity-30 italic">No logs found on record.</div>
                            )}
                        </div>
                    </GlassCard>
                </div>

                {/* AI Sidebar */}
                <div className="lg:col-span-4 h-full">
                    <GlassCard className="border-primary/30 p-8 h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-black shadow-[0_0_20px_#39FF14]">
                                <Zap size={24} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black tracking-tighter italic">AI COACH</h3>
                                <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Neural Engine 4.0</p>
                            </div>
                        </div>

                        <p className="text-gray-400 text-sm mb-8 leading-relaxed">Let our proprietary AI analyze your biometrics to generate optimized training paths.</p>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <Button variant="secondary" className="w-full text-[10px] font-black uppercase py-5 flex-col gap-2 h-auto hover:bg-white/10" onClick={() => handleGenerateAI('workout')}>
                                <Zap size={20} className="text-primary" /> Workout
                            </Button>
                            <Button variant="secondary" className="w-full text-[10px] font-black uppercase py-5 flex-col gap-2 h-auto hover:bg-white/10" onClick={() => handleGenerateAI('diet')}>
                                <Activity size={20} className="text-blue-400" /> Diet Plan
                            </Button>
                        </div>

                        <Button
                            variant="primary"
                            className="w-full py-4 gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 border-0 font-black tracking-tighter text-sm uppercase group"
                            onClick={() => handleGenerateAI('analyze')}
                        >
                            <Activity size={18} className="group-hover:animate-pulse" /> Launch Neural Progress Scan
                        </Button>

                        {/* Status/Error Messages */}
                        <div className="mt-8 flex-1">
                            {loadingAI && (
                                <div className="space-y-3 animate-pulse">
                                    <div className="h-4 bg-white/5 rounded-full w-full"></div>
                                    <div className="h-4 bg-white/5 rounded-full w-2/3"></div>
                                    <p className="text-center text-primary text-[10px] font-black uppercase tracking-widest mt-2">Connecting to GymX AI Cloud...</p>
                                </div>
                            )}

                            {aiError && (
                                <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-2xl text-red-500 text-xs flex gap-3 animate-fade-in">
                                    <AlertTriangle size={18} className="shrink-0" />
                                    <p className="font-medium leading-relaxed">{aiError}</p>
                                </div>
                            )}

                            {generatedPlan && (
                                <div className="mt-6 flex flex-col gap-4 animate-fade-in">
                                    <AIPlanRenderer plan={generatedPlan} />
                                    <Button
                                        variant="secondary"
                                        className="w-full border-primary/30 text-primary hover:bg-primary hover:text-black py-3"
                                        onClick={downloadPlanAsExcel}
                                    >
                                        Download Excel Report (.csv)
                                    </Button>
                                </div>
                            )}
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
