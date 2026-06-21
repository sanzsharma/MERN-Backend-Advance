const express = require('express')
const nodemon = require('nodemon')
const app = express()
const port = 3000

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

//How to use Requeset in Backend, route => '/'
//To fetch data 
app.get('/', (req, res) => {
    // res.send("Got a GET Request")
    res.sendFile('./dummy.html', 
        {root: __dirname}
    )

})

//create a new data and save it
app.post('/items', (req, res) => {
    // res.send("Got a POST Request")
    res.json({x:1, y:2, z:3})
})

//update the existing data
app.put('/items/:id', (req, res) => {
    res.send("Got a PUT Request")
})

//To remove/delte an item 
app.delete('/items/:id', (req, res) => {
    res.send("Got a DELETE Requests")
})

app.listen(port, () => {
  console.log(`Santosh app listening on port ${port}`)
})
