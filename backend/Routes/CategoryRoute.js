const express = require('express');

const router = express.Router();

const {addCategory, getallCategories,getCategorybyId,updateCategory,deleteCategory} = require ("../Controllers/CategoryController")

router.post("/add",addCategory)
router.get("/all", getallCategories)
router.get("/Category/:id",getCategorybyId)
router.put('/updateCategory/:id',updateCategory);
router.delete('/deleteCategory/:id', deleteCategory);
module.exports = router