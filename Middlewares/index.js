const express = require('express');
const app = express();
const port = 3000;

// Middleware functions are functions that have access to 
// the request object (req), the response object (res), 
// and the next function in the application’s request-response cycle.
// The next function is a function in the Express router which, when invoked, 
// executes the middleware succeeding the current middleware.

// Middleware functions can perform the following tasks:

// Execute any code.
// Make changes to the request and the response objects.
// End the request-response cycle.
// Call the next middleware in the stack.
//middleware can be place in order

//loading middleware into the app
// express.json()
//inbuilt middleware => convert the json(req.body) to valid javaScript object
app.use(express.json())

//Middleware - logging, auth, validation

//Creation of a middleware

// const loggingMiddleware = function (req, res, next) {
//     console.log("Loging is done")
//     next()
// }

// //loading middleware in application
// app.use(loggingMiddleware)

// const authMiddleware = function (req, res, next) {
//     console.log("Auth is done")
//     res.send("It time to return home")
//     // next()
// }

// app.use(authMiddleware)

// const validationMiddleware = function (req, res, next) {
//     console.log("Validation is done")
//     next()
// }

// app.use(validationMiddleware)

const route = require('./Routes/route')
// mount the router on the app
app.use('/api', route);

//-> /api/student - go to student route is running 
//-> /api/admin - go to admin route is running


app.get('/', (req, res) => {
    console.log("Route handler is printed")
    console.log(req.body)
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});