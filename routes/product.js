const express = require("express");
const { Product, productValidation } = require("./../models/product");
const route = express.Router();

route.get("/", async (req, res) => {
  let { take = 10, page = 1 } = req.query;
  let skip = (page - 1) * take;
  try {
    let data = await Product.find().skip(skip).limit(take);
    res.json(data);
  } catch (e) {
    res.status(404).json({ message: e });
  }
});

route.post("/", async (req, res) => {
  let { value, error } = productValidation.validate(req.body);
  try {
    if (error) {
      return res.json({ message: error.details[0].message });
    }
    let newPrd = new Product(value);
    await newPrd.save();
    res.json(newPrd);
  } catch (e) {
    res.status(404).json({ message: e });
  }
});

route.patch("/:id", async (req, res) => {
  let id = req.params.id;
  let changes = req.body;
  try {
    let changed = await Product.findByIdAndUpdate(id, changes, { new: true });
    res.json(changed);
  } catch (e) {
    res.status(404).json({ message: e });
  }
});

route.delete("/:id", async (req, res) => {
  let { id } = req.params;
  try {
    let deleted = await Product.findByIdAndDelete(id);
    res.json(deleted);
  } catch (e) {
    res.status(400).json({ message: e });
  }
});

module.exports = route;
