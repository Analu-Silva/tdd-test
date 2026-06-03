const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

//criar uma massa de dados com 5 produtos ficticios, contendo id,price e title
const products = [
  { id: 1, title: 'Produto 1', price: 10.99 },
  { id: 2, title: 'Produto 2', price: 19.99 },
  { id: 3, title: 'Produto 3', price: 5.49 },
  { id: 4, title: 'Produto 4', price: 15.00 },
  { id: 5, title: 'Produto 5', price: 25.00 },
];

// Middleware to parse JSON
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API is running successfully' });
});

app.get('/products', (req, res) => {
  res.json(products);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
  });
}

module.exports = app;