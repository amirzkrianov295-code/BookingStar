const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  type:      { type: String, required: true },
  price:     { type: Number, required: true },
  available: { type: Number, default: 10 },
  total:     { type: Number, default: 10 },
  size:      { type: String },
  beds:      { type: String },
});

const hotelSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, index: true },
    stars:       { type: Number, min: 1, max: 5 },
    rating:      { type: Number, default: 0 },
    location:    { type: String },
    city:        { type: String, default: 'Астана' },
    tagline:     { type: String },
    description: { type: String },
    images:      [String],
    amenities:   [String],
    rooms:       [roomSchema],
  },
  { timestamps: true }
);

hotelSchema.index({ name: 'text', tagline: 'text', description: 'text' });

module.exports = mongoose.model('Hotel', hotelSchema);
