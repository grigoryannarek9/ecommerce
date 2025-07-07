const express = require('express');
const router = express.Router();
const { createOrder, getOrdersByUser } = require('../controllers/orderController');

router.post('/:userId', createOrder);
router.get('/:userId', getOrdersByUser);

module.exports = router;
