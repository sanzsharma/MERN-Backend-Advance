const express = require('express');
const router = express.Router();

// routes specific modules
//middlewares
const auth = function(req, res, next) {
    console.log("I am inside auth middleware")

    //adding dumming user 
    req.user = {userId:1, role:"admin"}

    if(req.user) {
        //if a valid user is there in req, then proceed
        // to the next middleweare
        next()
    }
    else {
        //if not a valid user
        res.json({
            succces:false,
            message: "NOt a Valid User"
        })
    }
}

const isStudent = function(req,res, next) {
    console.log("I am inside isStudent middleware")

    if(req.user.role === "student") {
        next()
    }
    else {
        res.json({
            succces: false,
            message: "Access Denied, this route is only for student"
        })
    }
}

const isAdmin = function(req, res, next) {
    console.log("I am inside isAdmin middleware")

    if(req.user.role === "admin") {
        next()
    }
    else {
        res.json({
            succces: false,
            message: "Access Denied: this route is only for admin"
        })
    }
}

//routes
//middleware utilization

router.get("/student", auth, isStudent, (req, res) => {
    console.log("I am inside student route")
    res.send("Students specific page")
})


router.get("/admin", auth, isAdmin, (req, res) => {
    console.log("I am inside admin route")
    res.send("Admin specific page")
})


module.exports = router