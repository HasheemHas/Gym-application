const ChatMessage = require('../models/ChatMessage');

// @desc    Get chat history between two users
// @route   GET /api/chat/:receiverId
// @access  Private
const getChatHistory = async (req, res) => {
    // For general room or specific person logic
    // Implementation simplified for 'general' room or direct mock
    try {
        const messages = await ChatMessage.find({ room: 'general' }).sort({ createdAt: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Save chat message
// @route   POST /api/chat
// @access  Private
const saveMessage = async (req, res) => {
    const { room, message, author } = req.body; // author from body, usually req.user.id
    try {
        // We need user ID for reference, but taking shortcut for Mongoose transition quickly
        // Assuming req.user.id is available from auth middleware
        await ChatMessage.create({
            sender: req.user.id,
            room: room || 'general',
            message: message
        });
        res.status(201).json({ message: 'Message saved' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getChatHistory, saveMessage };
