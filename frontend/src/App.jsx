import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import Shop from './pages/Shop';
import Blog from './pages/Blog';
import Community from './pages/Community';
import Trainers from './pages/Trainers';
import Contact from './pages/Contact';
import About from './pages/About';
import Payment from './pages/Payment';
import Chat from './pages/Chat';
import FAQ from './pages/FAQ';
import Videos from './pages/Videos';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';

function App() {
    return (
        <Router>
            <AuthProvider>
                <div className="min-h-screen bg-background text-white">
                    <Navbar />
                    <div className="container mx-auto px-4 py-8">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/pricing" element={<Pricing />} />
                            <Route path="/shop" element={<Shop />} />
                            <Route path="/blog" element={<Blog />} />
                            <Route path="/community" element={<Community />} />
                            <Route path="/trainers" element={<Trainers />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/payment" element={<Payment />} />
                            <Route path="/chat" element={<Chat />} />
                            <Route path="/faq" element={<FAQ />} />
                            <Route path="/videos" element={<Videos />} />
                        </Routes>
                    </div>
                    <Footer />
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;
