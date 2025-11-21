const express = require("express");
const { RegisterUser, userLogin } = require("../controller/controller");
const route = express.Router();

route.post("/Register", RegisterUser);
route.post("/Login", userLogin);

module.exports = route;
