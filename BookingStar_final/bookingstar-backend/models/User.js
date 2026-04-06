const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const savedCardSchema = new mongoose.Schema({
  last4:    { type: String, required: true },
  brand:    { type: String, default: 'Visa' },
  expiry:   { type: String, required: true },
  cardHash: { type: String, required: true },
});

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      trim: true,
      minlength: [3, 'Username must be at least 3 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/\S+@\S+\.\S+/, 'Invalid email format'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    balance: { type: Number, default: 100000 }, // 100,000 KZT
    avatar:  { type: String, default: '👤' },
    role:    { type: String, enum: ['user', 'admin'], default: 'user' },
    savedCards: [savedCardSchema],
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
userSchema.methods.matchPassword = async function (entered) {
  return bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model('User', userSchema);
