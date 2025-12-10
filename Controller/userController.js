const User = require("../Model/UserModel");

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id } })
      .select("-password")
      .sort({ name: 1 });

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};