import React, { useState, useEffect } from 'react';
import { Plus, Trash2, AlertCircle } from 'lucide-react';
import axios from 'axios';

const TrainersPage = () => {
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({ name: '', speciality: '', bio: '', image: 'https://via.placeholder.com/150' });
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        fetchTrainers();
    }, []);

    const fetchTrainers = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/trainers');
            setTrainers(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setError('Failed to fetch trainers.');
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Note: In real app, you need to pass Auth token in headers
            const user = JSON.parse(localStorage.getItem('user'));
            const config = {
                headers: {
                    Authorization: `Bearer ${user?.token}`,
                },
            };
            const { data } = await axios.post('http://localhost:5000/api/trainers', formData, config);
            setTrainers([...trainers, data]);
            setFormData({ name: '', speciality: '', bio: '', image: 'https://via.placeholder.com/150' });
            setShowForm(false);
        } catch (error) {
            alert('Failed to add trainer: ' + (error.response?.data?.message || error.message));
        }
    };

    // Need to implement delete endpoint for trainers in backend first if we want this working
    // For now it just updates local state
    const handleDelete = (id) => {
        if (window.confirm('Delete this trainer?')) {
            setTrainers(trainers.filter(t => t._id !== id));
        }
    };

    if (loading) return <div className="p-8 text-center">Loading trainers...</div>;

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-black">Trainers</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-primary text-black px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-white transition"
                >
                    <Plus size={18} /> Add Trainer
                </button>
            </div>

            {/* Add Trainer Form */}
            {showForm && (
                <div className="bg-surface border border-white/10 rounded-xl p-6 mb-8 animate-fade-in">
                    <h3 className="text-xl font-bold mb-4">New Trainer Profile</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Full Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-black border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Speciality</label>
                                <input
                                    type="text"
                                    value={formData.speciality}
                                    onChange={(e) => setFormData({ ...formData, speciality: e.target.value })}
                                    className="w-full bg-black border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-400 text-sm mb-1">Bio</label>
                            <textarea
                                value={formData.bio}
                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                className="w-full bg-black border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none"
                                rows="3"
                            ></textarea>
                        </div>
                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white px-4 py-2">Cancel</button>
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Save Profile</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Trainers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trainers.map((trainer) => (
                    <div key={trainer._id} className="bg-surface border border-white/10 rounded-xl p-6 hover:border-primary/50 transition group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center text-xl font-bold overflow-hidden">
                                {trainer.image ? <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover" /> : trainer.name[0]}
                            </div>
                            <button
                                onClick={() => handleDelete(trainer._id)}
                                className="text-gray-600 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                        <h3 className="text-xl font-bold">{trainer.name}</h3>
                        <p className="text-primary text-sm font-bold uppercase tracking-wider mb-2">{trainer.speciality}</p>
                        <p className="text-gray-400 text-sm">{trainer.bio}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TrainersPage;
