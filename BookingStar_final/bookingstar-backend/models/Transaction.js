const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
    },
    type: {
      type: String,
      enum: ['debit', 'credit', 'topup'],
      required: true,
    },
    amount:      { type: Number, required: true },
    description: { type: String, required: true },
    category:    { type: String, enum: ['movie', 'hotel', 'restaurant', 'event', 'wallet', 'refund'] },
    balanceBefore: { type: Number },
    balanceAfter:  { type: Number },
    status: {
      type: String,
      enum: ['success', 'failed', 'pending'],
      default: 'success',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', transactionSchema);
