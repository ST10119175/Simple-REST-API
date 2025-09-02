const checkAuth = require('../middleware/check-auth');
const Order = require('../Models/Order'); // Import the Order model 
const product = require('../Models/product'); // Import the Product model  
const mongoose = require('mongoose');

exports.order_get_all =  (req, res, next) => {
    Order.find()
        .select('product quantity _id')
        .populate('product', 'name') // Populate product details
        .exec()
        .then(docs => {
            const response = {
                count: docs.length,
                orders: docs.map(doc => ({
                    product: doc.product,
                    quantity: doc.quantity,
                    _id: doc._id,
                    request: {
                        type: 'GET',
                        url: 'http://localhost:3000/orders/' + doc._id
                    }
                }))
            };
            res.status(200).json(response);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
};

exports.order_create_order = (req, res, next) => {
    const orders = new Order({
        _id: new mongoose.Types.ObjectId(),
        product: req.body.productId,
        quantity: req.body.quantity
    });
    orders.save()
        .then(result => {
            console.log(result);
            res.status(201).json({
                message: 'Order created successfully',
                createdOrder: {
                    _id: result._id,
                    product: result.product,
                    quantity: result.quantity
                },
                request: {
                    type: 'GET',
                    url: 'http://localhost:3000/orders/' + result._id
                }
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
}; 

exports.orders_get_order = (req, res, next) => {
    const id = req.params.orderId;
    Order.findById(id)
        .populate('product') // Populate product details
        .exec()
        .then(order => {
            if (!order) {
                return res.status(404).json({ message: 'Order not found' });
            }
            res.status(200).json({
                order: order,
                request: {
                    type: 'GET',
                    url: 'http://localhost:3000/orders/' + order._id
                }
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
};

exports.orders_delete_order = (req, res, next) => {
    const id = req.params.orderId;
    Order.remove({ _id: id })
        .exec()
        .then(result => {
            res.status(200).json({
                message: 'Order deleted',
                request: {
                    type: 'POST',
                    url: 'http://localhost:3000/orders',
                    body: { productId: 'ID', quantity: 'Number' }
                }
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
};