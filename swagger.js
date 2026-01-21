const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Room_Booking_API',
    description: 'API สำหรับจัดการเหล่าวายร้าย'
  },
  host: 'localhost:4000',
  schemes: ['http']
};

const outputFile = './swagger-output.json';
const routes = ['./src/index.js'];

swaggerAutogen(outputFile, routes, doc);