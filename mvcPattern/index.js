const express = require('express');
const connectDB = require('./config/db')
const dotenv = require('dotenv')
const productRoutes = require('./routes/productRoutes')
const app = express();

app.use(express.json())

//load env
dotenv.config()

const port = process.env.PORT;

//connect to Database
connectDB()

app.get('/', (req, res) => {
  res.send('Hello World!');
});

//load routes
app.use('/api', productRoutes)

// -> /api/products => hit 

app.listen(port, () => {
  console.log(`Product app listening on port ${port}`);
});