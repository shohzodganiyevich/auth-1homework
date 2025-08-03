const mongoose = require("mongoose");
const joi = require("joi");
const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  isimported: Boolean,
  category: {
    type: mongoose.Types.ObjectId,
    ref: "category",
  },
});

const Product = mongoose.model("product", ProductSchema);

const productValidation = joi.object({
  name: joi.string().required(),
  price: joi.number().min(0).required(),
  isimported: joi.boolean(),
});

module.exports = { Product, productValidation };
