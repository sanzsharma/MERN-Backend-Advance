const Product = require('../models/productModel')

//business logic

const getProducts = async(req, res) => {
    try {
        const allProducts = await Product.find()

        if(!allProducts || allProducts === 0) {
            res.json({
                message: "There is no Product"
            })

            //if we have product >= 1
            res.status(200).json({
                success: true,
                products: allProducts,
            })
        }
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server Error"
        })
    }
}

const createProduct = async (req, res) => {
    try {
        const {name, price, description, category} = req.body
        const newProduct = new Product({name, price, description, category})
        await newProduct.save()
        res.status(200).json({
            Product: newProduct
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server Error"
        })
    }
}

const updateProduct = async (req, res) => {

    try {
        console.log("PUT request arrive")
        const {id} = req.params
        const {name, price, description, category} = req.body

        const updateProduct = await Product.findByIdAndUpdate(id, {name, price, description, category})

        if(!updateProduct){
            res.json({
                message: "cannot find product"
            })
        }
        res.status(200).json({
            Product: updateProduct
        })

    } catch (error) {
         res.status(500).json({
            success: false,
            message: "Internal server Error"
        })
    }

}

module.exports = {getProducts, updateProduct}