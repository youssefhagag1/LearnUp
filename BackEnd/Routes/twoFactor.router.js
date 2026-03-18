const express = require("express");
const router = express.Router();

const {
  login2FA,
  enable2FA,
  verify2FA
} = require("../Controllers/twoFactor.controller");

const verifyToken = require("../middleware/verifyToken");

router.post("/login", login2FA);              
router.post("/enable", verifyToken, enable2FA);
router.post("/verify", verifyToken, verify2FA);

module.exports = router;
