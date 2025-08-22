const express = require('express');

const router = express.Router();

const {createOrderfromCart,getAllOrders,getOrderbyId} = require('../Controllers/OrdersController');
const auth = require('../Middleware/auth');
router.post('/add',auth,createOrderfromCart);
router.get('/get',auth,getAllOrders);
router.get('/getOrderbyId/:id',auth,getOrderbyId);
//*router.delete('/deleteOrder/:id', deleteOrder);
//*router.put('/updateOrder/:id',updateOrder);
module.exports = router 