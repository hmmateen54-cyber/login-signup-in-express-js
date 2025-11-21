const jwt = require("jsonwebtoken");

const AuthMiddleWere = async (req, res, next) => {
  const userToken = req.headers.authorization;
  if (!userToken) {
    res.status(404).json({
      message: "Token not found",
      success: false,
    });
  }
  try {
    const openToken = jwt.verify(userToken, "Secret_Key");
    if (openToken.role != "admin") {
      res.status(404).json({
        message: "Unauthorized Person",
        success: false,
      });
    }
    const userData = openToken;
    next();
  } catch (error) {
    console.log(`error: ${error}`);
    res.status(500).json({
      message: "Server Issue",
      success: false,
    });
  }
};

module.exports = AuthMiddleWere;
