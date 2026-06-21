const express = require("express")

const router = express.Router()

const User = require('../models/userModel')
const UserModel = require("../models/userModel")


//routes


//CURD operations


//View/Read operation
//fetch

router.get('/users', async(req,res) => {

    try {
        const users = await User.find()
        res.status(200).json(users)
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
        
    }
})


//Create operation

router.post('/users', async(req, res) => {
    try {
    console.log("Received request for POST method")
    const {name, age, weight} = req.body
    const newUser = new User({name, age, weight})
    await newUser.save()
    res.status(200).json({
        success: true, 
        user: newUser 
    })
    } 
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
        
    }
})


//Uptdate Operation

router.put('/users/:id', async(req, res) => {
    const {id} = req.params
    const {name, age, weight} = req.body

    try {
        const updatedUser = await User.findByIdAndUpdate(id, {name, age, weight})

        if(!updatedUser) {
            res.json({
                message: "User not found"
            })
        }

        //but if you have updated user successfully
        res.status(200).json({
            sucess: true,
            user: updatedUser
        })
    }
        
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })  
    }
    
})


//Delete operation

router.delete('/users/:id', async(req, res) => {
    const {id} = req.params

    try{
        const deletedUser = await User.findByIdAndDelete(id)

        if(!deletedUser) {
            res.json({
                message: "User not found"
            })

            //if user is found and deleted successfully
            res.status(200).json({
                success: true,
                user: deletedUser
            })
        }
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
        
    }


})

module.exports = router