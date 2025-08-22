const express = require('express');
const { addSubCategory, getallSubCategories, getSubCategorybyId, updateSubCategory, deleteSubCategory } = require('../Controllers/SubCategory');

const router = express.Router();

router.post("/add",addSubCategory)
router.get("/all", getallSubCategories)
router.get("/Category/:id",getSubCategorybyId)
router.put('/updateCategory/:id',updateSubCategory);
router.delete('/deleteCategory/:id', deleteSubCategory);
module.exports = router
