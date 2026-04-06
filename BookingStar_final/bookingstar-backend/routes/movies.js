const express = require('express');
const router  = express.Router();
const { getMovies, getMovie, createMovie, updateMovie, deleteMovie } = require('../controllers/itemControllers');
const { protect, authorize } = require('../middleware/auth');

router.get('/',    getMovies);
router.get('/:id', getMovie);
router.post('/',   protect, authorize('admin'), createMovie);
router.put('/:id', protect, authorize('admin'), updateMovie);
router.delete('/:id', protect, authorize('admin'), deleteMovie);

module.exports = router;
