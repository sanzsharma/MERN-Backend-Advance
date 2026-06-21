//Creating first Basic Backend App

const express = require('express')
const app = express()
const connectDB = require('./db');
const users = require('./routes/users')


const PORT = 3000

//body parser
app.use(express.json());

//connect to database
connectDB();

//load users and route mount
app.use('/api', users)

// --> /api/users 
//in user.js
//if want fetch hit get request => call get method 
//if hit post request => call post method

//CREATE route
app.get('/', (req, res) => {
    console.log("I am inside home page route handler")
    res.send("Hello Everyone, Welcome to MERN-Stack")
})

//app start
app.listen(PORT, () => {
    console.log("Serving is Up")
})