//chatController.js

const Message = require("../Model/messageSchema");

exports.getChat = async (req, res) => {
  try {
    const otherId = req.params.userId;
    const me = req.user._id;

    const messages = await Message.find({
      $or: [
        { sender: me, receiver: otherId },
        { sender: otherId, receiver: me }
      ]
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};