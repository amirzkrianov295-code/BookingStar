const express = require('express');
const router  = express.Router();
const { createBooking, getMyBookings, cancelBooking, createLooseBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

router.post('/loose',     protect, createLooseBooking);

router.post('/',          protect, createBooking);
router.get('/',           protect, getMyBookings);
router.delete('/:id',     protect, cancelBooking);

module.exports = router;
