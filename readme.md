
# Node.js REST API – Products, Orders & Users

## Overview
This is a secure RESTful API built with Node.js, Express, and MongoDB (Mongoose ORM). It manages products, orders, and user authentication, suitable for e-commerce or similar platforms.

## Features
- **User Authentication:** Signup, login, JWT-based protected routes
- **Products:** CRUD operations, image upload (Multer), secure endpoints
- **Orders:** CRUD operations, product reference, secure endpoints
- **File Uploads:** Product images stored in `/uploads`
- **Environment Config:** Uses `.env` for secrets and DB URIs
- **Logging:** Morgan for request logging
- **Error Handling:** Centralized error responses
- **Interactive API documentation with Swagger**
- **Advanced Swagger features:** schemas, examples, error responses, global parameters, tags, operationId, deprecation, contact/license info

## Technologies Used
- Node.js, Express
- MongoDB, Mongoose
- JWT (jsonwebtoken)
- Multer (file uploads)
- Morgan (logging)
- bcrypt (password hashing)
- dotenv (env config)


## API Endpoints

See `/api-docs` for interactive documentation.

### Users
- `POST /users/signup` – Register new user
- `POST /users/login` – Login, returns JWT
- `DELETE /users/:userId` – Delete user (auth required)

### Products
- `GET /products` – List all products
- `POST /products` – Create product (auth, image upload)
- `GET /products/:productId` – Get product by ID
- `PATCH /products/:productId` – Update product (auth)
- `DELETE /products/:productId` – Delete product (auth)

### Orders
- `GET /orders` – List all orders (auth)
- `POST /orders` – Create order (auth)
- `GET /orders/:orderId` – Get order by ID (auth)
- `DELETE /orders/:orderId` – Delete order (auth)

## API Documentation

Visit [`/api-docs`](http://localhost:3000/api-docs) for interactive Swagger documentation.

### Swagger Highlights
- **Schemas**: Models for User, Product, Order, and Error responses
- **Examples**: Sample requests and responses for all endpoints
- **Global Parameters**: Common headers like Authorization
- **Error Responses**: Standardized error schema
- **Tags**: Endpoints grouped by resource
- **operationId**: Unique operation names for each endpoint
- **Deprecation**: Deprecated endpoints are marked
- **Contact/License**: API info includes contact and license


## Authentication
- Protected routes require `Authorization: Bearer <JWT>` header
- JWT secret is stored in `.env`


## Setup Instructions

1. **Clone the repo**
2. **Install dependencies**
	```
	npm install
	```
3. **Configure environment**
	- Create a `.env` file with:
	  ```
	  MONGODB_URI=your_local_mongo_uri
	  MONGO_ATLAS_URI=your_atlas_uri
	  JWT_SECRET=your_jwt_secret
	  ```
4. **Start the server**
	```
	npm start
	```
	Server runs on `localhost:3000` by default.


## Usage
- Use Postman or similar to interact with endpoints
- For protected routes, login first and use the returned JWT


## Author
Nyiko Shabangu
