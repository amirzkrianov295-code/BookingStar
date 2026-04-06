const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  time:      { type: String, required: true }, // "10:00", "14:00", "19:30"
  label:     { type: String, required: true }, // "Утренний", "Дневной", "Вечерний"
  hall:      { type: String, required: true },
  seats:     { type: Number, default: 80 },
  available: { type: Number, default: 80 },
});

const cinemaSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  address:  { type: String, required: true },
  sessions: [sessionSchema],
});

const movieSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, index: true },
    genre:       { type: String, required: true },
    rating:      { type: Number, default: 0 },
    duration:    { type: String },
    year:        { type: Number },
    poster:      { type: String },
    backdrop:    { type: String },
    description: { type: String },
    price:       { type: Number, required: true },
    cinemas:     [cinemaSchema],
    ageRating:   { type: String, default: '16+' },
    director:    { type: String },
    cast:        [String],
  },
  { timestamps: true }
);

movieSchema.index({ title: 'text', genre: 'text', description: 'text' });

module.exports = mongoose.model('Movie', movieSchema);
