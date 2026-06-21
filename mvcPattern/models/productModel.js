// Model a Schema Using Mongoose

// A model defines a collection schema inside a MongoDB database.
// Create a model.js file and a Mongoose collection schema as follows:

const { Schema, model } = require("mongoose");

const ProductSchema = new Schema({
  name: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const ProductModel = model("Product", ProductSchema);

module.exports = ProductModel;
