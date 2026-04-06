const express = require('express');
const { getMovies, getMovie, getHotels, getHotel, getRestaurants, getRestaurant, getEvents, getEvent } = require('../controllers/itemControllers');

// Movies
const moviesRouter = express.Router();
moviesRouter.get('/',    getMovies);
moviesRouter.get('/:id', getMovie);
module.exports.moviesRouter = moviesRouter;

// Hotels
const hotelsRouter = express.Router();
hotelsRouter.get('/',    getHotels);
hotelsRouter.get('/:id', getHotel);
module.exports.hotelsRouter = hotelsRouter;

// Restaurants
const restaurantsRouter = express.Router();
restaurantsRouter.get('/',    getRestaurants);
restaurantsRouter.get('/:id', getRestaurant);
module.exports.restaurantsRouter = restaurantsRouter;

// Events
const eventsRouter = express.Router();
eventsRouter.get('/',    getEvents);
eventsRouter.get('/:id', getEvent);
module.exports.eventsRouter = eventsRouter;
