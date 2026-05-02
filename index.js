require('dotenv').config();

const express = require('express');
const cors = require('cors');

const prisma = require('./src/config/prisma');
const categoryRoutes = require('./src/routes/category-route');
const productRoutes = require('./src/routes/product-route');


const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Product Service Running');
});

// category routes
app.use('/api/categories', categoryRoutes);

// product routes
app.use('/api/products', productRoutes);    

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  try {

    await prisma.$connect();

    console.log('Database connected successfully');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {

    console.error('Failed to connect DB:', err.message);

    process.exit(1);
  }
};

startServer();