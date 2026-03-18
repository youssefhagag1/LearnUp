const express = require("express");
const {getUsers , getUser , deleteUser} = require("../Controllers/users.controller");
const verifyToken = require("../middleware/verifyToken");
const {ADMIN , STUDENT , INSTRUCTOR} = require("../Utils/role");
const {allowTo} = require("../middleware//allowTo");
const router = express.Router();

router.route("/")
        .get(verifyToken , getUsers)
router.route("/:id")
        .get(verifyToken , getUser)
        .delete(verifyToken , allowTo(ADMIN) , deleteUser)

module.exports = router