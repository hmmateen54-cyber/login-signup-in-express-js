

const addProducts = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User Add successfully",
  });
};
const editProducts = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User edit successfully",
  });
};
const dltProducts = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User delte successfully",
  });
};
const fetchProducts = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User fetch successfully",
  });
};

module.exports = { addProducts, fetchProducts, dltProducts, editProducts };
