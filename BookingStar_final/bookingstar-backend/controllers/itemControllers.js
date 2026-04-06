const Movie      = require('../models/Movie');
const Hotel      = require('../models/Hotel');
const Restaurant = require('../models/Restaurant');
const Event      = require('../models/Event');

// ─── Generic CRUD Helpers ───────────────────────────────────────────────────
const createItem = (Model) => async (req, res) => {
  try {
    const item = await Model.create(req.body);
    res.status(201).json({ success: true, item });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

const updateItem = (Model) => async (req, res) => {
  try {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, item });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

const deleteItem = (Model) => async (req, res) => {
  try {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, message: 'Item deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// ─── Movies ───────────────────────────────────────────────────────────────────
const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ rating: -1 });
    res.json({ success: true, count: movies.length, movies });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    res.json({ success: true, movie });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// ─── Hotels ───────────────────────────────────────────────────────────────────
const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ rating: -1 });
    res.json({ success: true, count: hotels.length, hotels });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ success: false, message: 'Hotel not found' });
    res.json({ success: true, hotel });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// ─── Restaurants ──────────────────────────────────────────────────────────────
const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({ rating: -1 });
    res.json({ success: true, count: restaurants.length, restaurants });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ success: false, message: 'Restaurant not found' });
    res.json({ success: true, restaurant });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// ─── Events ───────────────────────────────────────────────────────────────────
const getEvents = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const events = await Event.find(filter).sort({ date: 1 });
    res.json({ success: true, count: events.length, events });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, event });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = {
  getMovies, getMovie, createMovie: createItem(Movie), updateMovie: updateItem(Movie), deleteMovie: deleteItem(Movie),
  getHotels, getHotel, createHotel: createItem(Hotel), updateHotel: updateItem(Hotel), deleteHotel: deleteItem(Hotel),
  getRestaurants, getRestaurant, createRestaurant: createItem(Restaurant), updateRestaurant: updateItem(Restaurant), deleteRestaurant: deleteItem(Restaurant),
  getEvents, getEvent, createEvent: createItem(Event), updateEvent: updateItem(Event), deleteEvent: deleteItem(Event),
};
