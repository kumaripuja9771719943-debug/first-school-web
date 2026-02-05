import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  paymentId: {
    type: String,
    required: true,
    unique: true
  },
  consumerId: {
    type: String,
    required: true
  },
  billType: {
    type: String,
    required: true,
    enum: ['Water', 'Electricity', 'Property Tax', 'Other']
  },
  amount: {
    type: Number,
    required: true
  },
  billNumber: {
    type: String,
    required: true
  },
  paymentMethod: {
    type: String,
    default: 'Cash'
  },
  status: {
    type: String,
    enum: ['Completed', 'Failed', 'Pending'],
    default: 'Completed'
  },
  receiptUrl: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-generate payment ID before saving
paymentSchema.pre('save', async function(next) {
  if (!this.paymentId) {
    const count = await mongoose.model('Payment').countDocuments();
    this.paymentId = `PAY${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
