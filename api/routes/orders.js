
const express = require('express');
const router = express.Router();

const checkAuth = require('../middleware/check-auth');


const OrdersController = require('../controllers/orders');

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Get all orders
 *     responses:
 *       200:
 *         description: Returns a list of orders
 */
router.get('/', checkAuth, OrdersController.order_get_all);


/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create a new order
 *     responses:
 *       201:
 *         description: Order created
 */
router.post('/', checkAuth, OrdersController.order_create_order);

// Get a single order by ID
/**
 * @swagger
 * /orders/{orderId}:
 *   get:
 *     summary: Get a specific order by ID
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Returns the order details
 */
router.get('/:orderId',  checkAuth, OrdersController.orders_get_order);


/**
 * @swagger
 * /orders/{orderId}:
 *   delete:
 *     summary: Delete an order by ID
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order deleted
 */
router.delete('/:orderId',  checkAuth, OrdersController.orders_delete_order);


module.exports = router;