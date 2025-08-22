const express = require('express');
const {getallProducts, getProductbyId,deleteProduct, createProduct, updateProduct} = require('../Controllers/ProductController');

const isAdmin = require('../Middleware/isAdmin');
const auth = require('../Middleware/auth');
const upload = require ('../Middleware/upload')
const router = express.Router();

router.get('/getAllProducts',getallProducts);
router.get('/getProductbyId/:id',getProductbyId);
router.delete('/deleteProduct/:id',auth,isAdmin,deleteProduct);
router.post('/newProduct',auth,isAdmin,upload.single("image"),createProduct);
router.put('/updateProduct/:id',auth,isAdmin,updateProduct); // update se fait par "PUT"
module.exports = router 
