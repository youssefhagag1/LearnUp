const Cart = require("../Models/cart.model");

const createCart = async user => {
    const cart = new Cart ({
        user,
    });
  await cart.save();
}

module.exports = {createCart};