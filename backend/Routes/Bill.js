const express = require('express');
const router = express.Router();

const {addBill,getBillById} = require ("../Controllers/BillController");
const auth = require('../Middleware/auth');

router.post("/addBill",auth,addBill);
router.get("/getBillById/:id",auth,getBillById);


module.exports = router 