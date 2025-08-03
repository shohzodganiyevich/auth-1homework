const User = require("./../models/users");
const express = require("express");
const bcrypt = require("bcrypt");
const routeUser = express.Router();
const jwt = require("jsonwebtoken");
const secretKey = "kungaboqar";

routeUser.get("/", async (req, res) => {
  try {
    let data = await User.find();
    res.json(data);
  } catch (e) {
    res.status(404).json({ message: e });
  }
});

routeUser.post("/register", async (req, res) => {
  let { userName, password } = req.body;
  try {
    let user = await User.findOne({ userName });
    if (user) {
      return res
        .status(400)
        .json({ message: "User with userName already exists" });
    }
    let hash = bcrypt.hashSync(password, 10);
    const newUser = new User({ userName: userName, password: hash });
    await newUser.save();
    res.json(newUser);
  } catch (e) {
    res.status(404).json({ message: e });
  }
});

routeUser.post("/login", async (req, res) => {
  let { userName, password } = req.body;
  try {
    let user = User.findOne({ userName });
    if (!user) {
      return res
        .status(404)
        .json({ message: "User with this username not exists" });
    }
    const compare = bcrypt.compareSync(password, user.password);
    if (!compare) {
      return res.status(400).json({ message: "Incorrect password" });
    }
    const token = jwt.sign({ id: user._id, test: user.userName }, secretKey, {
      expiresIn: "15m",
    });
    res.json({ token });
  } catch (e) {
    res.status(404).json({ message: e });
  }
});

module.exports = { routeUser, secretKey };
