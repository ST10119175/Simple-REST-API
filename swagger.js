const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Learn',
      version: '1.0.0',
      description: 'A simple Express API',
      contact: {
        name: 'Your Name',
        email: 'your@email.com',
        url: 'https://yourwebsite.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '60d0fe4f5311236168a109ca' },
            email: { type: 'string', example: 'user@example.com' },
            password: { type: 'string', example: 'hashedpassword' }
          }
        },
        Product: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '60d0fe4f5311236168a109cb' },
            name: { type: 'string', example: 'Apple' },
            price: { type: 'number', example: 9.99 },
            productImage: { type: 'string', example: '/uploads/apple.png' }
          }
        },
        Order: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '60d0fe4f5311236168a109cc' },
            product: { $ref: '#/components/schemas/Product' },
            quantity: { type: 'number', example: 2 }
          }
        },
        Error: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Not found' },
            code: { type: 'integer', example: 404 }
          }
        }
      },
    parameters: {
      AuthorizationHeader: {
        name: 'Authorization',
        in: 'header',
        description: 'Bearer token for authentication',
        required: false,
        schema: {
          type: 'string',
          example: 'Bearer <token>'
        }
      }
    },
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [{ bearerAuth: [] }]
  },
  apis: ['./api/routes/*.js'], // Path to your route files
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };