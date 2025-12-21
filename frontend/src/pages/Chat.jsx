import React, { useState, useEffect, useContext, useRef } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Send, Hash, Users, MessageSquare, Bot, Sparkles, AlertCircle, Info } from 'lucide-react';

// Connect to backend
const socket = io.connect('http://localhost:5000');

const Chat = () => {
    const { user } = useContext(AuthContext);
    const [currentRoom, setCurrentRoom] = useState('General');
    const [currentMessage, setCurrentMessage] = useState('');
    const [messageList, setMessageList] = useState([]);
    const [loadingAI, setLoadingAI] = useState(false);
    const [error, setError] = useState('');
    const messagesEndRef = useRef(null);

    const rooms = [
        { name: 'General', icon: <Hash size={18} /> },
        { name: 'AI Coach', icon: <Bot size={18} className="text-primary" />, desc: 'Instant AI Support' },
        { name: 'Workouts', icon: <Hash size={18} /> },
        { name: 'Nutrition', icon: <Hash size={18} /> },
        { name: 'Support', icon: <Hash size={18} />, desc: 'Human Trainer Support' },
    ];

    useEffect(() => {
        if (user && currentRoom !== 'AI Coach') {
            socket.emit('join_chat', currentRoom);
        }

        const handleReceiveMessage = (data) => {
            if (data.room === currentRoom) {
                setMessageList((list) => [...list, data]);
            }
        };

        socket.on('receive_message', handleReceiveMessage);

        return () => {
            socket.off('receive_message', handleReceiveMessage);
        };
    }, [currentRoom, user]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messageList]);

    const joinRoom = (roomName) => {
        if (currentRoom !== roomName) {
            setCurrentRoom(roomName);
            setMessageList([]);
            setError('');
            if (roomName !== 'AI Coach') {
                socket.emit('join_chat', roomName);
            } else {
                setMessageList([{
                    author: 'AI Coach',
                    message: `Hello ${user?.name || 'there'}! I am your GymX AI Assistant. I can help with workout routines, nutrition tips, or platform guidance. Ask me anything!`,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isAI: true
                }]);
            }
        }
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (currentMessage.trim() !== "") {
            const messageData = {
                room: currentRoom,
                author: user?.name || 'Guest',
                message: currentMessage,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };

            if (currentRoom === 'AI Coach') {
                setMessageList((list) => [...list, messageData]);
                const query = currentMessage;
                setCurrentMessage("");
                setLoadingAI(true);
                setError('');

                try {
                    console.log('Hitting AI Chat API...');
                    const { data } = await axios.post('http://localhost:5000/api/ai/chat', { message: query });

                    setTimeout(() => {
                        setMessageList((list) => [...list, {
                            author: 'AI Coach',
                            message: data.response,
                            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                            isAI: true
                        }]);
                        setLoadingAI(false);
                    }, 800);
                } catch (err) {
                    console.error('AI Chat Error:', err);
                    setError('AI Service is currently offline. Please check if your backend server is running on port 5000.');
                    setLoadingAI(false);
                    setMessageList((list) => [...list, {
                        author: 'System',
                        message: "⚠️ Connection lost. AI Coach is unable to respond. Please ensure the backend is running.",
                        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        isSystem: true
                    }]);
                }
            } else {
                await socket.emit('send_message', messageData);
                setMessageList((list) => [...list, messageData]);
                setCurrentMessage("");
            }
        }
    };

    return (
        <div className="pt-24 pb-12 h-screen flex flex-col animate-fade-in container mx-auto px-4 max-w-7xl">
            <div className="flex-1 flex bg-surface border border-white/5 rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                {/* Channels Sidebar */}
                <div className="w-80 bg-black/40 border-r border-white/5 flex flex-col hidden lg:flex">
                    <div className="p-8 border-b border-white/5">
                        <h2 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-3">
                            <Sparkles size={16} className="text-primary" /> Channels
                        </h2>
                    </div>
                    <div className="flex-1 p-6 space-y-3 overflow-y-auto custom-scrollbar">
                        {rooms.map((room) => (
                            <button
                                key={room.name}
                                onClick={() => joinRoom(room.name)}
                                className={`w-full group flex flex-col items-start p-4 rounded-2xl transition-all duration-300 ${currentRoom === room.name
                                    ? 'bg-primary text-black shadow-lg shadow-primary/20'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                    }`}
                            >
                                <div className="flex items-center gap-3 w-full">
                                    <span className={`p-2 rounded-xl ${currentRoom === room.name ? 'bg-black/10' : 'bg-white/5 text-gray-500'}`}>{room.icon}</span>
                                    <div className="flex-1 text-left">
                                        <p className="font-black text-sm uppercase tracking-tight">{room.name}</p>
                                        <p className={`text-[10px] ${currentRoom === room.name ? 'text-black/60' : 'text-gray-600'}`}>{room.desc || 'Community discussion'}</p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                    <div className="p-6 bg-black/60 border-t border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-blue-500 p-0.5 shadow-lg">
                                <div className="w-full h-full bg-black rounded-full flex items-center justify-center font-bold text-xs uppercase">{user?.name[0]}</div>
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm font-black truncate">{user?.name}</p>
                                <p className="text-[10px] text-green-500 flex items-center gap-1 font-bold"><span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> ONLINE</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Chat Content */}
                <div className="flex-1 flex flex-col bg-black/20">
                    {/* Chat Header */}
                    <div className="p-6 border-b border-white/5 flex items-center justify-between backdrop-blur-xl bg-black/20">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-2xl ${currentRoom === 'AI Coach' ? 'bg-primary/20 text-primary' : 'bg-white/5 text-gray-400'}`}>
                                {currentRoom === 'AI Coach' ? <Bot /> : <Hash />}
                            </div>
                            <div>
                                <h3 className="font-black text-xl tracking-tight uppercase italic">{currentRoom}</h3>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                                    {currentRoom === 'AI Coach' ? 'Active Neural Link' : 'Secure Community Tunnel'}
                                </p>
                            </div>
                        </div>
                        <div className="hidden md:flex items-center gap-4">
                            <button className="text-gray-500 hover:text-white transition"><Users size={20} /></button>
                            <button className="text-gray-500 hover:text-white transition"><Info size={20} /></button>
                        </div>
                    </div>

                    {/* Chat Messages Library */}
                    <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar scroll-smooth">
                        {messageList.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-20">
                                <MessageSquare size={80} strokeWidth={1} />
                                <p className="font-black uppercase tracking-[0.3em] text-sm">Quiet atmosphere</p>
                            </div>
                        ) : (
                            messageList.map((msg, index) => {
                                const isMe = msg.author === (user?.name || 'Guest');
                                const isAI = msg.isAI;
                                const isSystem = msg.isSystem;

                                if (isSystem) {
                                    return (
                                        <div key={index} className="flex justify-center">
                                            <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-6 py-2 rounded-full text-xs font-bold flex items-center gap-2">
                                                <AlertCircle size={14} /> {msg.message}
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <div key={index} className={`flex flex-col group animate-fade-in ${isMe ? 'items-end' : 'items-start'}`}>
                                        <div className={`flex items-end gap-3 max-w-[85%] ${isMe ? 'flex-row-reverse' : ''}`}>
                                            <div className={`w-9 h-9 rounded-2xl flex items-center justify-center text-xs font-black shadow-lg ${isMe ? 'bg-white text-black' : isAI ? 'bg-primary text-black' : 'bg-gray-800 text-gray-400'}`}>
                                                {isAI ? <Bot size={18} /> : msg.author[0]}
                                            </div>
                                            <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                                                {!isMe && <span className={`text-[10px] font-black uppercase tracking-widest mb-1.5 ${isAI ? 'text-primary' : 'text-gray-500'}`}>{msg.author}</span>}
                                                <div className={`px-5 py-3 rounded-2xl text-sm leading-relaxed shadow-xl ${isMe
                                                    ? 'bg-white text-black font-medium rounded-tr-none'
                                                    : isAI
                                                        ? 'bg-primary/10 text-white border border-primary/20 rounded-tl-none font-medium'
                                                        : 'bg-white/5 text-white border border-white/5 rounded-tl-none'
                                                    }`}>
                                                    {msg.message}
                                                </div>
                                                <span className="text-[9px] text-gray-600 mt-2 font-black uppercase tracking-widest">{msg.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                        {loadingAI && (
                            <div className="flex items-center gap-3 ml-12 text-primary animate-pulse">
                                <div className="flex gap-1">
                                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest">AI Coach is thinking...</span>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Chat Input Engine */}
                    <div className="p-8 backdrop-blur-xl bg-black/40 border-t border-white/5">
                        <form onSubmit={sendMessage} className="relative flex items-center gap-4">
                            <input
                                type="text"
                                value={currentMessage}
                                onChange={(e) => setCurrentMessage(e.target.value)}
                                placeholder={`Transmit message to #${currentRoom}...`}
                                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:border-primary focus:outline-none focus:bg-white/10 transition-all placeholder:text-gray-600"
                            />
                            <button
                                type="submit"
                                disabled={!currentMessage.trim() || loadingAI}
                                className="bg-primary text-black p-4 rounded-2xl hover:scale-110 active:scale-95 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:grayscale"
                            >
                                <Send size={20} className="transform rotate-[-15deg]" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chat;
