// const express = require('express');
// const router = express.Router();

// const { Login,signUp,Profile} = require('../Controller/AuthController');
// const AuthMiddleware = require('../Middlewares/AuthMiddleware');

// router.post('/login', Login);
// router.post('/signup', signUp);
// router.get('/profile', AuthMiddleware, Profile);

// module.exports = router;


//userRoute.js

const express = require("express");
const auth = require("../Middlewares/AuthMiddleware");
const { getUsers } = require("../Controller/userController");
const router = express.Router();

router.get("/", auth, getUsers);

module.exports = router;