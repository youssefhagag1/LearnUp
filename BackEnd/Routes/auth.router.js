const express = require("express");
const router = express.Router();

const {
  register,
  login,
  refresh,
  logout,
  googleAuth,
} = require("../Controllers/auth.controller");

router.post("/register", register);
router.post("/login", login);
router.post("/google", googleAuth);
router.get("/refresh", refresh);
router.post("/logout", logout);

module.exports = router;

