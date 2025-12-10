//messageRoute.js


const express = require("express");
const router = express.Router();
const auth = require("../Middlewares/AuthMiddleware");
const { sendMessage, updateStatus } = require("../Controller/messageController");

// store message in DB
router.post("/", auth, sendMessage);

// update message status (delivered/seen)
router.put("/status", auth, updateStatus);

module.exports = router;