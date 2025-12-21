import React from 'react';
import { Server, Database, Cpu, Activity, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Health = () => {
    // Mock Data for Real-time Latency
    const latencyData = [
        { time: '10:00', ms: 24 },
        { time: '10:05', ms: 28 },
        { time: '10:10', ms: 25 },
        { time: '10:15', ms: 45 },
        { time: '10:20', ms: 22 },
        { time: '10:25', ms: 26 },
        { time: '10:30', ms: 23 },
    ];

    const logs = [
        { id: 1, type: 'error', msg: 'Failed to sync with payment gateway', time: '10:15 AM' },
        { id: 2, type: 'warning', msg: 'High memory usage detected (85%)', time: '09:45 AM' },
        { id: 3, type: 'success', msg: 'Daily backup completed successfully', time: '04:00 AM' },
    ];

    return (
        <div className="animate-fade-in">
            <h2 className="text-3xl font-black mb-8">System Health</h2>

            {/* Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-surface border border-white/10 p-6 rounded-xl flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                        <Server size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">API Server</h3>
                        <p className="text-green-500 text-sm font-bold flex items-center gap-1">
                            <CheckCircle size={12} /> Operational
                        </p>
                    </div>
                </div>

                <div className="bg-surface border border-white/10 p-6 rounded-xl flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                        <Database size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">MongoDB</h3>
                        <p className="text-green-500 text-sm font-bold flex items-center gap-1">
                            <CheckCircle size={12} /> Connected
                        </p>
                    </div>
                </div>

                <div className="bg-surface border border-white/10 p-6 rounded-xl flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                        <Clock size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Uptime</h3>
                        <p className="text-gray-400 text-sm">14d 2h 15m</p>
                    </div>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Resource Usage */}
                <div className="bg-surface border border-white/10 p-6 rounded-xl">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Cpu size={20} /> Resource Usage</h3>

                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-gray-400">CPU Load</span>
                                <span className="text-sm font-bold">42%</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-2">
                                <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: '42%' }}></div>
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-gray-400">Memory (RAM)</span>
                                <span className="text-sm font-bold">2.4GB / 4GB</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-2">
                                <div className="bg-purple-500 h-2 rounded-full transition-all duration-500" style={{ width: '60%' }}></div>
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-gray-400">Disk Space</span>
                                <span className="text-sm font-bold">45%</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{ width: '45%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Response Time Chart */}
                <div className="bg-surface border border-white/10 p-6 rounded-xl">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Activity size={20} /> Response Latency</h3>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={latencyData}>
                                <XAxis dataKey="time" stroke="#555" fontSize={12} />
                                <YAxis stroke="#555" fontSize={12} />
                                <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} />
                                <Line type="monotone" dataKey="ms" stroke="#39FF14" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* System Logs */}
            <div className="bg-surface border border-white/10 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-white/10">
                    <h3 className="text-xl font-bold">Recent System Logs</h3>
                </div>
                <div className="divide-y divide-white/5">
                    {logs.map((log) => (
                        <div key={log.id} className="p-4 flex items-center gap-4 hover:bg-white/5 transition">
                            <div className={`w-2 h-2 rounded-full ${log.type === 'error' ? 'bg-red-500' :
                                    log.type === 'warning' ? 'bg-orange-500' : 'bg-green-500'
                                }`} />
                            <span className="text-xs font-mono text-gray-500">{log.time}</span>
                            <span className={`text-sm ${log.type === 'error' ? 'text-red-400' :
                                    log.type === 'warning' ? 'text-orange-400' : 'text-gray-300'
                                }`}>
                                {log.msg}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Health;
