const express = require("express");
const { getCart, addToCart, clearCart , removeCourse } = require("../Controllers/cart.controller");
const verifyToken = require("../middleware/verifyToken");
const { ADMIN, STUDENT } = require("../Utils/role");
const { allowTo } = require("../middleware/allowTo");
const router = express.Router();

router.route("/")
    .get(verifyToken, allowTo(STUDENT),  getCart)
    .post(verifyToken, allowTo(STUDENT), addToCart)
    .patch(verifyToken , allowTo(STUDENT) , removeCourse)
    .delete(verifyToken, allowTo(STUDENT), clearCart);

module.exports = router;