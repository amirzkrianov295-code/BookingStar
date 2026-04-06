const mongoose = require('mongoose');
const User        = require('../models/User');
const Booking     = require('../models/Booking');
const Transaction = require('../models/Transaction');
const Movie       = require('../models/Movie');
const Hotel       = require('../models/Hotel');
const Restaurant  = require('../models/Restaurant');
const Event       = require('../models/Event');

// ─── helpers ──────────────────────────────────────────────────────────────────
const validateCard = (card) => {
  if (!card) return { ok: false, msg: 'Card data required' };
  const { number, expiry, cvv } = card;
  if (!number || !expiry || !cvv) return { ok: false, msg: 'Card number, expiry and CVV required' };

  const cleaned = String(number).replace(/\s/g, '');
  if (!/^\d{16}$/.test(cleaned)) return { ok: false, msg: 'Card number must be 16 digits' };
  if (!/^\d{3,4}$/.test(String(cvv))) return { ok: false, msg: 'Invalid CVV' };
  if (!/^\d{2}\/\d{2}$/.test(String(expiry))) return { ok: false, msg: 'Expiry format: MM/YY' };

  // Mock: reject specific test "declined" card
  if (cleaned === '0000000000000000') return { ok: false, msg: 'Card declined' };
  return { ok: true, last4: cleaned.slice(-4), brand: detectBrand(cleaned) };
};

const detectBrand = (num) => {
  if (/^4/.test(num)) return 'Visa';
  if (/^5[1-5]/.test(num)) return 'Mastercard';
  if (/^3[47]/.test(num)) return 'Amex';
  return 'Card';
};

// ─── POST /api/bookings ───────────────────────────────────────────────────────
const createBooking = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const userId = req.user._id;
    const { type, itemId, paymentMethod = 'balance', card, ...details } = req.body;

    if (!['movie', 'hotel', 'restaurant', 'event'].includes(type)) {
      return res.status(400).json({ success: false, message: 'Invalid booking type' });
    }

    // ── 1. Resolve item & compute total ───────────────────────────────────────
    let itemName, totalAmount;

    if (type === 'movie') {
      const movie = await Movie.findById(itemId).session(session);
      if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });

      const { cinema: cinemaName, session: sessionLabel, seats = [] } = details;
      if (!seats.length) return res.status(400).json({ success: false, message: 'Select at least 1 seat' });

      // Find cinema + session and check availability
      const cinemaDoc = movie.cinemas.find((c) => c.name === cinemaName);
      if (!cinemaDoc) return res.status(404).json({ success: false, message: 'Cinema not found' });
      const sessionDoc = cinemaDoc.sessions.find((s) => s.label === sessionLabel);
      if (!sessionDoc) return res.status(404).json({ success: false, message: 'Session not found' });
      if (sessionDoc.available < seats.length) {
        return res.status(400).json({ success: false, message: 'Not enough seats available' });
      }

      // Deduct seats
      sessionDoc.available -= seats.length;
      await movie.save({ session });

      itemName    = movie.title;
      totalAmount = movie.price * seats.length;
    }

    else if (type === 'hotel') {
      const hotel = await Hotel.findById(itemId).session(session);
      if (!hotel) return res.status(404).json({ success: false, message: 'Hotel not found' });

      const { roomType, nights = 1, guests = 1 } = details;
      const room = hotel.rooms.find((r) => r.type === roomType);
      if (!room) return res.status(404).json({ success: false, message: 'Room type not found' });
      if (room.available < 1) return res.status(400).json({ success: false, message: 'Room type sold out' });

      room.available -= 1;
      await hotel.save({ session });

      itemName    = hotel.name;
      totalAmount = room.price * nights;
    }

    else if (type === 'restaurant') {
      const rest = await Restaurant.findById(itemId).session(session);
      if (!rest) return res.status(404).json({ success: false, message: 'Restaurant not found' });

      const { tableId, orderItems = [] } = details;
      const table = rest.tables.find((t) => t.tableId === tableId);
      if (!table) return res.status(404).json({ success: false, message: 'Table not found' });
      if (!table.available) return res.status(400).json({ success: false, message: 'Table already reserved' });

      table.available = false;
      await rest.save({ session });

      itemName    = rest.name;
      totalAmount = orderItems.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);
      if (totalAmount === 0) totalAmount = rest.avgCheck;
    }

    else if (type === 'event') {
      const event = await Event.findById(itemId).session(session);
      if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

      const { section: sectionName, ticketQty = 1 } = details;
      const sec = event.sections.find((s) => s.name === sectionName);
      if (!sec) return res.status(404).json({ success: false, message: 'Section not found' });
      if (sec.available < ticketQty) return res.status(400).json({ success: false, message: 'Not enough tickets' });

      sec.available   -= ticketQty;
      event.seatsLeft -= ticketQty;
      await event.save({ session });

      itemName    = event.title;
      totalAmount = sec.price * ticketQty;
    }

    // ── 2. Payment processing ─────────────────────────────────────────────────
    const user = await User.findById(userId).session(session);

    if (paymentMethod === 'card') {
      const cardResult = validateCard(card);
      if (!cardResult.ok) {
        await session.abortTransaction();
        return res.status(400).json({ success: false, message: cardResult.msg });
      }
      // Save card if not already saved
      const exists = user.savedCards.some((c) => c.last4 === cardResult.last4);
      if (!exists) {
        user.savedCards.push({
          last4:    cardResult.last4,
          brand:    cardResult.brand,
          expiry:   card.expiry,
          cardHash: `${cardResult.last4}_${card.expiry}`,
        });
      }
    } else {
      // Balance payment
      if (user.balance < totalAmount) {
        await session.abortTransaction();
        return res.status(400).json({
          success: false,
          message: `Insufficient balance. Need ₸${totalAmount.toLocaleString()}, have ₸${user.balance.toLocaleString()}`,
        });
      }
    }

    const balanceBefore = user.balance;
    if (paymentMethod === 'balance') user.balance -= totalAmount;
    await user.save({ session });

    // ── 3. Create booking ─────────────────────────────────────────────────────
    const booking = await Booking.create(
      [{ userId, type, itemId, itemName, totalAmount, paymentMethod, ...details }],
      { session }
    );

    // ── 4. Create transaction record ──────────────────────────────────────────
    await Transaction.create(
      [{
        userId,
        bookingId:     booking[0]._id,
        type:          'debit',
        amount:        totalAmount,
        description:   `Оплата: ${itemName}`,
        category:      type,
        balanceBefore,
        balanceAfter:  user.balance,
        status:        'success',
      }],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({
      success: true,
      message: 'Booking confirmed!',
      booking: booking[0],
      newBalance: user.balance,
    });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    console.error('Booking error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/bookings  — user's bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/bookings/:id  — cancel booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user._id });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.status === 'cancelled') return res.status(400).json({ success: false, message: 'Already cancelled' });

    booking.status = 'cancelled';
    await booking.save();

    // Refund to balance
    const user = await User.findById(req.user._id);
    const balanceBefore = user.balance;
    user.balance += booking.totalAmount;
    await user.save();

    await Transaction.create({
      userId:        req.user._id,
      bookingId:     booking._id,
      type:          'credit',
      amount:        booking.totalAmount,
      description:   `Возврат: ${booking.itemName}`,
      category:      booking.type,
      balanceBefore,
      balanceAfter:  user.balance,
      status:        'success',
    });

    res.json({ success: true, message: 'Booking cancelled and refunded', newBalance: user.balance });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─── POST /api/bookings/loose ──────────────────────────────────────────────────
const createLooseBooking = async (req, res) => {
  try {
    const bookingData = { ...req.body, userId: req.user._id };
    // map common fields
    if (bookingData.name && !bookingData.itemName) bookingData.itemName = bookingData.name;
    if (bookingData.amount && !bookingData.totalAmount) bookingData.totalAmount = bookingData.amount;
    
    const booking = await Booking.create(bookingData);
    res.status(201).json({ success: true, booking });
  } catch (err) {
    console.error('Loose booking error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createBooking, getMyBookings, cancelBooking, createLooseBooking };
