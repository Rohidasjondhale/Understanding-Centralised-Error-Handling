const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

const errorHandler = require('./utils/errorHandler');

app.use(express.json());

app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);

app.use((req, res) => {
  res.status(404).send("Page Not Found");
});

app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
