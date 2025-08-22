const express = require('express');
const router = express.Router();
const {getWhishList, addProductToWishlist,RemoveFromWhishList}= require ("../Controllers/WhishListController");
const auth = require('../MiddleWare/auth');

router.post('/WhishList',auth,addProductToWishlist);

router.get('/getWhishList',auth,getWhishList);
router.delete('/FromWhishList/:id', auth,RemoveFromWhishList)

module.exports = router 