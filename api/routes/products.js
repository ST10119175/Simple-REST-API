const express = require('express');
const router = express.Router();
const multer = require('multer');

const checkAuth = require('../middleware/check-auth');
const productsController = require('../controllers/products');



const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads')
    },
    filename: function (req, file, cb) {
        cb(null, new Date().getDate() + '-' + file.originalname)
    }
});

const fileFilter = (req, file, cb) => {
    // Accept images only
    if (file.mimetype == 'image/jpeg' || file.mimetype == 'image/png') {
        cb(null, true);
    } else {
        cb(new Error('Not an image! Please upload an image.'), false);
    }
};

const upload = multer({
    storage: storage, limits:
    {
            fileSize: 1024 * 1024 * 5

    },
    fileFilter: fileFilter
}); // Limit file size to 5MB

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', productsController.products_get_all);

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create a new product
 *     responses:
 *       201:
 *         description: Product created
 */
router.post('/', checkAuth, upload.single('productImage'), productsController.products_create_product);

/**
 * @swagger
 * /products/{productId}:
 *   get:
 *     summary: Get a specific product by ID
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Returns the product details
 */
router.get('/:productId', productsController.products_get_product);

/**
 * @swagger
 * /products/{productId}:
 *   patch:
 *     summary: Update a product by ID
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product updated
 */
router.patch('/:productId', checkAuth, productsController.products_update_product);

/**
 * @swagger
 * /products/{productId}:
 *   delete:
 *     summary: Delete a product by ID
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product deleted
 */
router.delete('/:productId', checkAuth, productsController.products_delete_product);

module.exports = router;