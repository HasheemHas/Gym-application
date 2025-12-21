import React from 'react';
import { Users, DollarSign, Activity, Dumbbell } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const Dashboard = () => {
    // Mock Data
    const stats = [
        { label: 'Total Users', value: '1,240', icon: <Users className="text-blue-400" />, change: '+12%' },
        { label: 'Revenue', value: '$45,200', icon: <DollarSign className="text-green-400" />, change: '+8%' },
        { label: 'Active Sessions', value: '340', icon: <Activity className="text-orange-400" />, change: '+24%' },
        { label: 'Trainers', value: '18', icon: <Dumbbell className="text-purple-400" />, change: '+0%' },
    ];

    const data = [
        { name: 'Mon', revenue: 4000 },
        { name: 'Tue', revenue: 3000 },
        { name: 'Wed', revenue: 2000 },
        { name: 'Thu', revenue: 2780 },
        { name: 'Fri', revenue: 1890 },
        { name: 'Sat', revenue: 2390 },
        { name: 'Sun', revenue: 3490 },
    ];

    return (
        <div className="animate-fade-in">
            <h2 className="text-3xl font-black mb-8">Dashboard Overview</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-surface border border-white/10 p-6 rounded-xl">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-white/5 rounded-lg border border-white/5">{stat.icon}</div>
                            <span className="text-green-500 text-xs font-bold bg-green-500/10 px-2 py-1 rounded">{stat.change}</span>
                        </div>
                        <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                        <p className="text-gray-500 text-sm">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-surface border border-white/10 p-6 rounded-xl">
                    <h3 className="text-xl font-bold mb-6">Revenue Analytics</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#39FF14" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#39FF14" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                                <XAxis dataKey="name" stroke="#555" />
                                <YAxis stroke="#555" />
                                <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} />
                                <Area type="monotone" dataKey="revenue" stroke="#39FF14" fillOpacity={1} fill="url(#colorRev)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-surface border border-white/10 p-6 rounded-xl">
                    <h3 className="text-xl font-bold mb-6">New Memberships</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                                <XAxis dataKey="name" stroke="#555" />
                                <YAxis stroke="#555" />
                                <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} />
                                <Bar dataKey="revenue" fill="#a855f7" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
