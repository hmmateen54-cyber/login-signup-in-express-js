const express = require("express");
const mongoose = require("mongoose");
const serverRoutes = require("./Routes/routes");
const productRoute = require("./Routes/productsRoute");

const app = express();

app.use(express.json());

const Port = 5000;

mongoose
  .connect("mongodb://localhost:27017/FullInOneProject")
  .then(() => console.log("Server is connected to mongoose"))
  .catch((e) => {
    console.log("Error: " + e);
  });

app.use("/Auth", serverRoutes);
app.use("/routes", productRoute);

app.listen(Port, console.log("server is running on Port: " + Port));
