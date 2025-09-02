const Product = require('../Models/product'); // Import the Product model
const product = require('../Models/product');
const mongoose = require('mongoose');



exports.products_get_all = (req, res, next) => {
    product.find()
        .select('name price _id productImage')
        .exec()
        .then(docs => {
            const response = {
                count : docs.length,
                products : docs.map(doc => ({
                    name: doc.name,
                    price: doc.price,
                    productImage: doc.productImage,
                    _id: doc._id,
                    request: {
                        type: 'GET',
                        url: 'http://localhost:3000/products/' + doc._id
                    }
                }))
            };

            if (docs.length >= 0) {

                res.status(200).json(response);
            } else {
                res.status(404).json({
                    message: 'No products found'
                });
            }
        })
        .catch(err => {
            console.log(err);
            res.status(500).json(
                {
                    error: err
                })
        });
}; 


exports.products_create_product = (req, res, next) => {
    console.log(req.file); // Log the uploaded file information
    const product = new Product({
        _id: new mongoose.Types.ObjectId(),
        name: req.body.name,
        price: req.body.price,
        productImage: req.file.path
    });

    product
        .save()
        .then(result => {
            console.log(result);
        }).catch(err => console.log(err));


    res.status(201).json({
        message: 'created product successfully',
        createdProduct: {
            _id: product._id,
            name: product.name,
            price: product.price,
            request: {
                type: 'GET',
                url: 'http://localhost:3000/products/' + product._id
            }
        }
    });
};

exports.products_get_product = (req, res, next) => {
    const id = req.params.productId;
    Product.findById(id)
        .select('name price _id')
        .exec()
        .then(product => {
            if (!product) {
                return res.status(404).json({ message: 'Product not found' });
            }
            res.status(200).json({ 
                product: product,
                request: {
                    type: 'GET',
                    url: 'http://localhost:3000/products/' + product._id
                }
             });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({
                message: 'Internal server error ',
                error: err
            });
        });
};

exports.products_update_product = (req, res, next) => {
   const id = req.params.productId;
    const updateOps = {};
    for (const ops of req.body) {
        updateOps[ops.propName] = ops.value;
    }
    Product.updateOne({ _id: id }, { $set: updateOps })
        .exec()
        .then(result => {
            res.status(200).json(
                {
                    message: 'Product updated successfully',
                    request: {
                        type: 'GET',
                        url: 'http://localhost:3000/products/' + id
                    }
                }
            );
        })
        .catch(err => {
            console.log(err);
            res.status(500).json(
                {
                    error: err
                })
        });

}

exports.products_delete_product = (req, res, next) => {
    const id = req.params.productId;
    Product.deleteOne({ _id: id })
        .exec()
        .then(result => {
            res.status(200).json(
                {
                    message: 'Product deleted successfully',
                    request: {
                        type: 'POST',
                        url: 'http://localhost:3000/products',
                        body: {
                            name: 'String',
                            price: 'Number'
                        }
                    }
                }
            );
        })
        .catch(err => {
            console.log(err)
            res.status(500).json(
                {
                    error: err
                })
        })

};