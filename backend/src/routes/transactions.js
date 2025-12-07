const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/transactionsController');

router.get('/', ctrl.getTransactions);

module.exports = router;
