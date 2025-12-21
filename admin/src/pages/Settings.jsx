import React, { useState } from 'react';
import { Save, Lock, Bell, Globe } from 'lucide-react';

const Settings = () => {
    const [loading, setLoading] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => setLoading(false), 1500);
    };

    return (
        <div className="animate-fade-in max-w-4xl">
            <h2 className="text-3xl font-black mb-8">Platform Settings</h2>

            <form onSubmit={handleSave} className="space-y-8">
                {/* General Section */}
                <div className="bg-surface border border-white/10 rounded-xl p-6">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Globe size={20} className="text-primary" /> General Information</h3>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-400 text-sm mb-2">Site Name</label>
                            <input type="text" defaultValue="GymX Fitness" className="w-full bg-black border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none" />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-sm mb-2">Support Email</label>
                            <input type="email" defaultValue="support@gymx.com" className="w-full bg-black border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none" />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-gray-400 text-sm mb-2">Maintenance Mode</label>
                            <div className="flex items-center gap-3">
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" />
                                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                </label>
                                <span className="text-sm text-gray-500">Enable to temporarily disable public access.</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Security Section */}
                <div className="bg-surface border border-white/10 rounded-xl p-6">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Lock size={20} className="text-primary" /> Security</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                            <div>
                                <h4 className="font-bold">Allow New Registrations</h4>
                                <p className="text-sm text-gray-500">If disabled, new users cannot sign up.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                            <div>
                                <h4 className="font-bold">Enforce 2FA for Admins</h4>
                                <p className="text-sm text-gray-500">Require Two-Factor Authentication for dashboard access.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-primary text-black px-8 py-3 rounded-lg font-bold hover:bg-white transition flex items-center gap-2 disabled:opacity-50"
                    >
                        <Save size={18} /> {loading ? 'Saving...' : 'Save Settings'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Settings;
