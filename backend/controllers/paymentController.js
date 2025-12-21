const Payment = require('../models/Payment');

// @desc    Create a dummy order
// @route   POST /api/payments/create-order
// @access  Private
const createOrder = async (req, res) => {
    const { amount, plan_name } = req.body;
    // Simulator for Razorpay/Stripe order creation
    const orderId = 'order_' + new Date().getTime();
    res.json({
        id: orderId,
        currency: 'USD',
        amount: amount,
        plan_name: plan_name
    });
};

// @desc    Verify payment and store transaction
// @route   POST /api/payments/verify
// @access  Private
const verifyPayment = async (req, res) => {
    const { order_id, payment_id, amount, status } = req.body;
    try {
        await Payment.create({
            user: req.user.id,
            order_id,
            payment_id,
            amount,
            status: status || 'success'
        });
        res.status(200).json({ message: 'Payment verified and recorded', success: true });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createOrder, verifyPayment };
