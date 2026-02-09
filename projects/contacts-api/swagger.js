const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Contacts API',
      version: '1.0.0',
      description: 'A simple Contacts API for managing contact information.'
    },
    servers: [
      {
        url: 'https://contacts-api-37r4.onrender.com'
      }
    ]
  },
  apis: ['./routes/contacts.js'] // Path to API routes
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;