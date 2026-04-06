const User        = require('../models/User');
const Transaction = require('../models/Transaction');

// GET /api/transactions — user's transaction history
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ success: true, count: transactions.length, transactions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/wallet/topup — top up balance
const topUp = async (req, res) => {
  try {
    const { amount, card } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid amount' });
    }
    if (amount > 1000000) {
      return res.status(400).json({ success: false, message: 'Maximum top-up is ₸1,000,000' });
    }

    // Validate card
    if (!card || !card.number || !card.expiry || !card.cvv) {
      return res.status(400).json({ success: false, message: 'Card details required for top-up' });
    }
    const cleaned = String(card.number).replace(/\s/g, '');
    if (!/^\d{16}$/.test(cleaned)) {
      return res.status(400).json({ success: false, message: 'Card number must be 16 digits' });
    }
    if (cleaned === '0000000000000000') {
      return res.status(400).json({ success: false, message: 'Card declined' });
    }

    const user = await User.findById(req.user._id);
    const balanceBefore = user.balance;
    user.balance += Number(amount);
    await user.save();

    await Transaction.create({
      userId:        user._id,
      type:          'topup',
      amount:        Number(amount),
      description:   `Пополнение баланса`,
      category:      'wallet',
      balanceBefore,
      balanceAfter:  user.balance,
      status:        'success',
    });

    res.json({
      success:    true,
      message:    `Balance topped up by ₸${Number(amount).toLocaleString()}`,
      newBalance: user.balance,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/wallet/balance
const getBalance = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('balance username');
    res.json({ success: true, balance: user.balance, username: user.username });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getTransactions, topUp, getBalance };
