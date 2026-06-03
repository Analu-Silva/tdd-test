const request = require('supertest');
const app = require('../src/index');

describe('API Endpoints', () => {
  describe('GET /', () => {
    test('should return welcome message with endpoints info', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body).toEqual({
        message: 'API is running successfully'
      });
    });
  });

  describe('GET /products', () => {
    test('should return the list of all products', async () => {
      const response = await request(app)
        .get('/products')
        .expect(200);

      expect(response.body).toEqual([
        { id: 1, title: 'Produto 1', price: 10.99 },
        { id: 2, title: 'Produto 2', price: 19.99 },
        { id: 3, title: 'Produto 3', price: 5.49 },
        { id: 4, title: 'Produto 4', price: 15.00 },
        { id: 5, title: 'Produto 5', price: 25.00 },
      ]);
    });
  });
});