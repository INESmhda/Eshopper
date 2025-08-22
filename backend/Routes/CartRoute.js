const express = require('express');
const router = express.Router();
const {addToCart,RemoveFromCart,updateCart,getCart}= require ("../Controllers/CartController");
const auth = require('../Middleware/auth');

router.post("/add",auth,addToCart) // pour proteger Cart
router.post("/RemoveFromCart",auth,RemoveFromCart)
router.put("/updateCart/:id",auth,updateCart)
router.get('/AllCart',auth,getCart);

module.exports = router 