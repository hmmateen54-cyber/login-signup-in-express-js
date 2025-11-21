const userModel = require("../Model/model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const RegisterUser = async (req, res) => {
  const { Name, Email, Password } = req.body;
  try {
    if (!Name || !Email || !Password) {
      res.status(404).json({
        message: "All Fields are required",
        succss: false,
      });
    }
    const existingUser = await userModel.findOne({ Email });
    if (existingUser) {
      return res.json({
        success: false,
        message: "Email already registered. Please login instead.",
      });
    }
    const passwordhash = await bcrypt.hash(Password, 10);

    const userCount = await userModel.countDocuments();
    const firstLogin = userCount === 0 ? "admin" : "user";

    const addUser = new userModel({
      Name,
      Email,
      Password: passwordhash,
      Role: firstLogin,
    });
    await addUser.save();
    res.status(200).json({
      message: "User add Successfully",
      sucess: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Issue",
      succss: false,
    });
  }
};

const userLogin = async (req, res) => {
  const { Email, Password } = req.body;

  try {
    const user = await userModel.findOne({ Email });
    if (!user) {
      res.status(404).json({
        message: "User not Found",
        success: false,
      });
    }
    const isPasswordMatch = await bcrypt.compare(Password, user.Password);
    if (!isPasswordMatch) {
      res.status(400).json({
        message: "Password Incorrect",
        success: false,
      });
    }
    const token = jwt.sign(
      {
        id: user._id,
        email: user.Email,
        role: user.Role,
      },
      "Secret_Key",
      { expiresIn: "1h" }
    );
    res.status(200).json({
      message: "User loin successfully",
      success: true,
      token,
    });
  } catch (error) {
    console.log("Error: " + error);
    res.status(500).json({
      message: "Server Issue",
      success: false,
    });
  }
};

module.exports = { RegisterUser, userLogin };
