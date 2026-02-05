import Payment from '../models/Payment.js';

// Create a new payment
export const createPayment = async (req, res) => {
  try {
    const { consumerId, billType, amount, billNumber, paymentMethod } = req.body;

    if (!consumerId || !billType || !amount || !billNumber) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const payment = new Payment({
      consumerId,
      billType,
      amount,
      billNumber,
      paymentMethod: paymentMethod || 'Cash'
    });

    await payment.save();
    res.status(201).json({
      success: true,
      message: 'Payment processed successfully',
      payment
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all payments
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get payment by ID
export const getPaymentById = async (req, res) => {
  try {
    const { id } = req.params;
    const payment = await Payment.findOne({ paymentId: id });
    
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get payment by consumer ID
export const getPaymentByConsumerId = async (req, res) => {
  try {
    const { consumerId } = req.params;
    const payments = await Payment.find({ consumerId }).sort({ createdAt: -1 });
    res.json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
