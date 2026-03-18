const express = require("express");
const {getContacts , getContact , createContact } = require("../Controllers/contact.controller");
const router = express.Router();
router.route("/")
        .get(getContacts)
        .post(createContact);
router.route("/:id")
        .get(getContact)
module.exports = router;