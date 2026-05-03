const express = require("express");
const bodyParser = require("body-parser");
const db = require("./models");

const app = express();
app.use(bodyParser.json());

const productRoutes = require("./routes/products");
app.use("/products", productRoutes);

db.sequelize.sync();

module.exports = app;