const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  price:     { type: Number, required: true },
  color:     { type: String, default: '#3B82F6' },
  available: { type: Number, default: 500 },
  total:     { type: Number, default: 500 },
});

const eventSchema = new mongoose.Schema(
  {
    category:    { type: String, enum: ['sports', 'concert', 'theater', 'exhibition'], required: true },
    title:       { type: String, required: true, index: true },
    subtitle:    { type: String },
    date:        { type: String, required: true },
    time:        { type: String, required: true },
    venue:       { type: String, required: true },
    address:     { type: String },
    city:        { type: String, default: 'Астана' },
    price:       { type: Number, required: true },
    priceMax:    { type: Number },
    image:       { type: String },
    heroImage:   { type: String },
    description: { type: String },
    tags:        [String],
    seatsTotal:  { type: Number, default: 5000 },
    seatsLeft:   { type: Number, default: 5000 },
    sections:    [sectionSchema],
  },
  { timestamps: true }
);

eventSchema.index({ title: 'text', subtitle: 'text', venue: 'text', description: 'text' });

module.exports = mongoose.model('Event', eventSchema);
