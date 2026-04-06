const express = require('express');
const router  = express.Router();
const { topUp, getBalance } = require('../controllers/walletController');
const { protect }  = require('../middleware/auth');
const { validate } = require('../middleware/validate');
router.get('/balance', protect, getBalance);
router.post('/topup',  protect, validate(['amount']), topUp);
module.exports = router;
