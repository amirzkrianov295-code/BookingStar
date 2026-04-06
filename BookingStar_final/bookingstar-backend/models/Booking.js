const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['movie', 'hotel', 'restaurant', 'event'],
      required: true,
    },
    // Reference to the booked item (polymorphic)
    itemId:   { type: String },
    itemName: { type: String, required: true },

    // Movie-specific
    cinema:  { type: String },
    session: { type: String },
    seats:   [String],

    // Hotel-specific
    roomType:   { type: String },
    checkIn:    { type: String },
    checkOut:   { type: String },
    nights:     { type: Number },
    guests:     { type: Number },

    // Restaurant-specific
    tableId:       { type: String },
    reservationDate: { type: String },
    reservationTime: { type: String },
    guestCount:    { type: Number },
    orderItems:    [{ name: String, price: Number, qty: Number }],

    // Event-specific
    section:    { type: String },
    ticketQty:  { type: Number },

    totalAmount: { type: Number },
    amount: { type: Number },
    detail: { type: String },
    name: { type: String },
    status: {
      type: String,
      enum: ['confirmed', 'cancelled', 'pending'],
      default: 'confirmed',
    },
    paymentMethod: { type: String, default: 'balance' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
