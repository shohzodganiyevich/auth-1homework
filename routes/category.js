const express = require("express");
const { Category, categoryValidation } = require("./../models/category");
const api = express.Router();

api.get("/", async (req, res) => {
  let { take = 10, page = 1 } = req.query;
  let skip = (page - 1) * take;
  try {
    let data = await Category.find().skip(skip).limit(take);
    res.json(data);
  } catch (e) {
    res.status(404).json({ message: e });
  }
});

api.post("/", async (req, res) => {
  try {
    let { value, error } = categoryValidation.validate(req.body);
    if (error) {
      return res.json({ message: error.details[0].message });
    }
    let newCategory = new Category(value);
    await newCategory.save();
    res.json(newCategory);
  } catch (e) {
    res.status(400).json({ message: e });
  }
});

api.patch("/:id", async (req, res) => {
  let id = req.params.id;
  let changes = req.body;
  try {
    let changed = await Category.findByIdAndUpdate(id, changes, { new: true });
    res.json(changed);
  } catch (e) {
    res.status(404).json({ message: e });
  }
});

api.delete("/:id", async (req, res) => {
  let { id } = req.params;
  try {
    let deleted = await Category.findByIdAndDelete(id);
    res.json(deleted);
  } catch (e) {
    res.status(400).json({ message: e });
  }
});

module.exports = api;
