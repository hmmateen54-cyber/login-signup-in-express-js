const mongoose = require("mongoose");

const UserSchema = mongoose.Schema({
  Name: { type: String, required: true },
  Email: { type: String, unique: true, required: true },
  Password: { type: String, required: true },
  Role: { type: String, default: "user" },
});

const userModel = mongoose.model("Users", UserSchema);

module.exports = userModel;
