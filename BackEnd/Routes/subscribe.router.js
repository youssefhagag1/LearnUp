const express = require("express");
const router = express.Router();
const {createSubscribe , getSubscribtions , publishNewsViaEmail} = require("../Controllers/subscrib.controller")
router.route("/")
        .get(getSubscribtions)
        .post(createSubscribe)

router.route("/publish")
        .post(publishNewsViaEmail)

module.exports = router