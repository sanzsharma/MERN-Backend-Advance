//including express module and initializing an app
const express = require('express')
const app = express()

//variable that stores the port number
const port = 3000

// app.get('/', (req, res) => {
//     console.log("Get request arrived")
// })

//request -> get / put / post / delete
//path -> /, /about, /articles, /blog

app.get('/', (req, res) => {
  res.send('Hello World!');
});


//start your app or server
app.listen(port, () => {
    console.log("Application has been started")
})
