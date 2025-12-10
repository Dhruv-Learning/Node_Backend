//authMiddleware


const jwt = require("jsonwebtoken");
const User = require("../Model/UserModel");

module.exports = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "secret123");
    req.user = await User.findById(payload.id).select("-password");
    if (!req.user) return res.status(401).json({ message: "Invalid user" });
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};