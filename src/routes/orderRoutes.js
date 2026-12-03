const express = require('express');
const router = express.Router();
const {
  placeOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder
} = require('../controllers/orderController');

router.route('/')
  .post(placeOrder)
  .get(getOrders);

router.route('/:id')
  .get(getOrderById)
  .delete(deleteOrder);

router.patch('/:id/status', updateOrderStatus);

module.exports = router;
