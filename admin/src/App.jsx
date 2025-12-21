import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Dumbbell, Activity, Settings, LogOut, Calendar } from 'lucide-react';

// Placeholder Pages (will create next)
import Dashboard from './pages/Dashboard';
import UsersPage from './pages/Users';
import TrainersPage from './pages/Trainers';
import HealthPage from './pages/Health';
import SettingsPage from './pages/Settings';
import AttendancePage from './pages/Attendance';
import Login from './pages/Login';

function App() {
    const location = useLocation();
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    // Logout Function
    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    // If not logged in and not on login page, redirect
    if (!user && location.pathname !== '/login') {
        return <Routes><Route path="*" element={<Login />} /></Routes>;
    }

    // Special case for Login page if already logged in
    if (user && location.pathname === '/login') {
        return <Routes><Route path="*" element={<Dashboard />} /></Routes>;
    }

    const links = [
        { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
        { name: 'Users', path: '/users', icon: <Users size={20} /> },
        { name: 'Trainers', path: '/trainers', icon: <Dumbbell size={20} /> },
        { name: 'Attendance', path: '/attendance', icon: <Calendar size={20} /> },
        { name: 'System Health', path: '/health', icon: <Activity size={20} /> },
        { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
    ];

    return (
        <div className="flex min-h-screen bg-black text-white">
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="*" element={
                    <>
                        {/* Sidebar */}
                        <aside className="w-64 bg-surface border-r border-white/10 flex flex-col fixed h-full z-10">
                            <div className="p-6 border-b border-white/10">
                                <h1 className="text-2xl font-black italic tracking-tighter">
                                    GYM<span className="text-primary">X</span> <span className="text-xs font-normal text-gray-500 not-italic">ADMIN</span>
                                </h1>
                            </div>

                            <nav className="flex-1 p-4 space-y-2">
                                {links.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition font-medium ${location.pathname === link.path
                                            ? 'bg-primary text-black font-bold'
                                            : 'text-gray-400 hover:bg-white/10 hover:text-white'
                                            }`}
                                    >
                                        {link.icon}
                                        {link.name}
                                    </Link>
                                ))}
                            </nav>

                            <div className="p-4 border-t border-white/10">
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 w-full px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-lg transition"
                                >
                                    <LogOut size={20} /> Logout
                                </button>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <main className="flex-1 ml-64 p-8">
                            <Routes>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/users" element={<UsersPage />} />
                                <Route path="/trainers" element={<TrainersPage />} />
                                <Route path="/attendance" element={<AttendancePage />} />
                                <Route path="/health" element={<HealthPage />} />
                                <Route path="/settings" element={<SettingsPage />} />
                                <Route path="*" element={<div className="text-gray-500">Page under construction</div>} />
                            </Routes>
                        </main>
                    </>
                } />
            </Routes>
        </div>
    );
}

export default App;
