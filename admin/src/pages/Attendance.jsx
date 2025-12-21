import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Search, User, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const AttendancePage = () => {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const config = {
                headers: { Authorization: `Bearer ${user?.token}` }
            };
            const { data } = await axios.get('http://localhost:5000/api/attendance', config);
            setAttendance(data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch global attendance records.');
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500 animate-pulse">Loading Attendance Logs...</div>;

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-black">Attendance Logs</h2>
                    <p className="text-gray-500">Monitoring trainer and customer facility usage.</p>
                </div>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search logs..."
                        className="bg-surface border border-white/10 rounded-lg py-2 px-4 pl-10 text-white focus:outline-none focus:border-primary w-64"
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
                </div>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-xl mb-6 flex items-center gap-3">
                    <AlertCircle size={20} />
                    <p className="text-sm font-bold">{error}</p>
                </div>
            )}

            <div className="bg-surface border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                <table className="w-full text-left">
                    <thead className="bg-white/5 text-gray-400 text-xs uppercase tracking-widest font-black">
                        <tr>
                            <th className="p-5">User</th>
                            <th className="p-5">Role</th>
                            <th className="p-5">Date</th>
                            <th className="p-5">Check In</th>
                            <th className="p-5">Check Out</th>
                            <th className="p-5">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {attendance.map((log) => (
                            <tr key={log._id} className="hover:bg-white/5 transition group">
                                <td className="p-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold">
                                            {log.user?.name[0]}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white group-hover:text-primary transition">{log.user?.name}</p>
                                            <p className="text-[10px] text-gray-500">{log.user?.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-5">
                                    <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${log.user?.role === 'trainer' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}>
                                        {log.user?.role}
                                    </span>
                                </td>
                                <td className="p-5 text-gray-400 text-sm font-mono">
                                    {new Date(log.date).toLocaleDateString()}
                                </td>
                                <td className="p-5">
                                    <div className="flex items-center gap-2 text-green-400 text-sm font-bold font-mono">
                                        <Clock size={14} /> {log.checkIn}
                                    </div>
                                </td>
                                <td className="p-5">
                                    {log.checkOut ? (
                                        <div className="flex items-center gap-2 text-red-400 text-sm font-bold font-mono">
                                            <Clock size={14} /> {log.checkOut}
                                        </div>
                                    ) : (
                                        <span className="text-xs text-yellow-500 italic opacity-50">Session Active</span>
                                    )}
                                </td>
                                <td className="p-5">
                                    <div className={`flex items-center gap-1 text-xs font-bold ${log.checkOut ? 'text-gray-500' : 'text-green-500'}`}>
                                        <CheckCircle size={14} /> {log.checkOut ? 'Completed' : 'On-Site'}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {attendance.length === 0 && !error && (
                    <div className="p-20 text-center flex flex-col items-center gap-4 opacity-30">
                        <Calendar size={64} />
                        <p className="text-xl font-bold">No logs found for the current period.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AttendancePage;
