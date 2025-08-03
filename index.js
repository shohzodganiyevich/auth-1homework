const express = require("express");
const mongoose = require("mongoose");
const app = express();
const CategoryRoute = require("./routes/category");
const ProductRoute = require("./routes/product");
const {routeUser} = require("./routes/users");

mongoose
  .connect("mongodb://127.0.0.1:27017/HomeWorkAuth")
  .then(() => console.log("connected to db"))
  .catch((e) => console.log(e));

app.use(express.json());
app.use("/category", CategoryRoute);
app.use("/product", ProductRoute);
app.use("/", routeUser);

app.listen(3000, () => console.log("server runs on 3000 port"));
