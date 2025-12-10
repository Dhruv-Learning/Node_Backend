//MessageController.js

const Message = require("../Model/messageSchema");
const User = require("../Model/UserModel");

// SEND MESSAGE (store in DB)
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, message, status } = req.body;
    const senderId = req.user._id;

    if (!receiverId || !message)
      return res.status(400).json({ message: "Receiver & message required" });

    const msg = await Message.create({
      sender: senderId,
      receiver: receiverId,
      message,
      status: status || "sent",
    });

    res.json(msg);
  } catch (err) {
    res.status(500).json({ message: "Failed to send message" });
  }
};

// UPDATE MESSAGE STATUS (delivered / seen)
exports.updateStatus = async (req, res) => {
  try {
    const { messageId, status } = req.body;

    const updated = await Message.findByIdAndUpdate(
      messageId,
      { status },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Failed to update status" });
  }
};
