const express = require('express');
const router  = express.Router();
const { getHotels, getHotel, createHotel, updateHotel, deleteHotel } = require('../controllers/itemControllers');
const { protect, authorize } = require('../middleware/auth');

router.get('/',    getHotels);
router.get('/:id', getHotel);
router.post('/',   protect, authorize('admin'), createHotel);
router.put('/:id', protect, authorize('admin'), updateHotel);
router.delete('/:id', protect, authorize('admin'), deleteHotel);

module.exports = router;
