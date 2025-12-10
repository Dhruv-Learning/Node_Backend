//chatRoute.js

const express = require("express");
const auth = require("../Middlewares/AuthMiddleware");
const { getChat } = require("../Controller/chatController");
const router = express.Router();

router.get("/:userId", auth, getChat);

module.exports = router;