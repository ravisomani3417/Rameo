const express = require('express');
const { getOrders, getOrder, createOrder, updateOrder } = require('../controllers/orderController');
const { auth, admin } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, admin, getOrders);
router.get('/:id', auth, getOrder);
router.post('/', auth, createOrder);
router.put('/:id', auth, admin, updateOrder);

module.exports = router;