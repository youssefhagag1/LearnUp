const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const {allowTo} = require("../middleware/allowTo");
const {ADMIN, STUDENT} = require("../Utils/role");
const {studentChat, ListChats, singleChatMessages} = require("../Controllers/chat.controller");

router.get("/student", verifyToken, allowTo(STUDENT), studentChat);

router.get("/admin", verifyToken, allowTo(ADMIN), ListChats);

router.get("/admin/:chatId/messages", verifyToken, allowTo(ADMIN), singleChatMessages);

module.exports = router;
