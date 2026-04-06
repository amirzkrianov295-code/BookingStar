const express = require('express');
const router  = express.Router();
const { register, login, getProfile, updateProfile } = require('../controllers/authController');
const { protect }   = require('../middleware/auth');
const { validate }  = require('../middleware/validate');

router.post('/register', validate(['username', 'email', 'password']), register);
router.post('/login',    validate(['email', 'password']), login);
router.get('/profile',   protect, getProfile);
router.put('/profile',   protect, updateProfile);

module.exports = router;
