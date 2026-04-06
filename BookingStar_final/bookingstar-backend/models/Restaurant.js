const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  price:       { type: Number, required: true },
  description: { type: String },
});

const tableSchema = new mongoose.Schema({
  tableId:   { type: String, required: true },
  seats:     { type: Number, required: true },
  time:      { type: String, required: true },
  available: { type: Boolean, default: true },
});

const restaurantSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, index: true },
    cuisine:     { type: String },
    avgCheck:    { type: Number },
    rating:      { type: Number, default: 0 },
    address:     { type: String },
    city:        { type: String, default: 'Астана' },
    tagline:     { type: String },
    description: { type: String },
    image:       { type: String },
    coverImage:  { type: String },
    tables:      [tableSchema],
    menu:        { type: Map, of: [menuItemSchema] },
  },
  { timestamps: true }
);

restaurantSchema.index({ name: 'text', cuisine: 'text', description: 'text' });

module.exports = mongoose.model('Restaurant', restaurantSchema);
