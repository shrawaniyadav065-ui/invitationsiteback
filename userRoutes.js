const express = require("express");
const router = express.Router();

// NAV BAROBAR BAGH - registerUser, loginUser
const { loginUser, registerUser } = require('./userController')

router.post("/login", loginUser);
router.post("/register", registerUser);

module.exports = router;
