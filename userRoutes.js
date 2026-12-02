const express = require("express");
const router = express.Router();

// NAV BAROBAR BAGH - registerUser, loginUser
const { loginUser, registerUser } = require("../controllers/usercontroller");

router.post("/login", loginUser);
router.post("/register", registerUser);

module.exports = router;