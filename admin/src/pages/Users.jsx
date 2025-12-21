import React, { useState, useEffect } from 'react';
import { Search, MoreVertical, Trash2, Edit, AlertCircle } from 'lucide-react';
import axios from 'axios';

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            // Note: In real app, you need to pass Auth token in headers
            const user = JSON.parse(localStorage.getItem('user'));
            const config = {
                headers: {
                    Authorization: `Bearer ${user?.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/users', config);
            setUsers(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setError('Failed to fetch users. Ensure you are logged in as Admin.');
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                const user = JSON.parse(localStorage.getItem('user'));
                const config = {
                    headers: {
                        Authorization: `Bearer ${user?.token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/users/${id}`, config);
                setUsers(users.filter(u => u._id !== id));
            } catch (error) {
                alert('Failed to delete user');
            }
        }
    };

    if (loading) return <div className="p-8 text-center">Loading users...</div>;
    if (error) return (
        <div className="p-8 text-center flex flex-col items-center gap-4">
            <AlertCircle className="text-red-500" size={48} />
            <h2 className="text-xl font-bold">{error}</h2>
            <p className="text-gray-400">Please login to the main site as an Admin first, then refresh this page.</p>
        </div>
    );

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-black">User Management</h2>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search users..."
                        className="bg-surface border border-white/10 rounded-lg py-2 px-4 pl-10 text-white focus:outline-none focus:border-primary w-64"
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
                </div>
            </div>

            <div className="bg-surface border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-white/5 text-gray-400 text-sm uppercase">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">Join Date</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {users.map((user) => (
                            <tr key={user._id} className="hover:bg-white/5 transition">
                                <td className="p-4 font-bold">{user.name}</td>
                                <td className="p-4 text-gray-400">{user.email}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${user.role === 'admin' ? 'bg-purple-500/20 text-purple-500' :
                                            user.role === 'trainer' ? 'bg-orange-500/20 text-orange-500' : 'bg-blue-500/20 text-blue-500'
                                        }`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="p-4 text-gray-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                                <td className="p-4 text-right">
                                    <button onClick={() => handleDelete(user._id)} className="p-2 text-gray-400 hover:text-red-500 transition"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsersPage;
