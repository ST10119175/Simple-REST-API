require('dotenv').config();
const express = require('express');
const app = express();
const morgarn = require('morgan');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const { swaggerUi, specs } = require('./swagger');



const productRoutes = require('./api/routes/products');
const ordersRoutes = require('./api/routes/orders');
const userRoutes = require('./api/routes/users');

const mongoUri = process.env.MONGO_ATLAS_URI || process.env.MONGODB_URI || "mongodb://localhost:27017/myapp";
mongoose.connect(mongoUri);

//check which connection is successful
mongoose.connection.on('connected', () => {
    console.log('Mongoose connected successfully ');
});

app.use(morgarn('dev'));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use('/uploads', express.static('uploads')); // Serve static files from the 'uploads' directory

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header(
        "Access-Control-Allow-Headers", 
        "Origin, X-Requested-With, Content-Type, Accept, Authorization"
    );
    if (req.method === 'OPTIONS') {
        res.header('Access-Control-Allow-Methods', 'PUT, POST, PATCH, DELETE, GET');
        return res.status(200).json({});
    }
    next();
});

app.use('/products', productRoutes);
app.use('/orders', ordersRoutes);
app.use('/users', userRoutes);


app.use((req , res , next )=> 
    {
        const error = new Error('Not found');
        error.status = 404;
        next(error);
    });

   app.use((error,req,res,next)=>
    {
        res.status(error.status || 500);
        res.json({
            error:
            {
                message: error.message
            }
        })

    }); 

module.exports = app;