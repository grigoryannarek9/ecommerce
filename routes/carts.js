const express = require('express');
const router = express.Router();
const { addItemToCart, getCartByUser } = require('../controllers/cartController');

router.post('/:userId/add', addItemToCart);
router.get('/:userId', getCartByUser);

module.exports = router;
