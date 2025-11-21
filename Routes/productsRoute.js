const express = require("express");
const productRoute = express.Router();
const AuthMiddleWere = require("../middlewere/middlewre");
const {
  addProducts,
  fetchProducts,
  dltProducts,
  editProducts,
} = require("../controller/productController");

productRoute.post("/add", AuthMiddleWere, addProducts);
productRoute.post("/dlt", AuthMiddleWere, dltProducts);
productRoute.post("/fetch", AuthMiddleWere, fetchProducts);
productRoute.post("/edit", AuthMiddleWere, editProducts);

module.exports = productRoute;
