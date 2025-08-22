const Category = require("../models/Category");

const addCategory = async (req, res) => 
{
    try {
        
        const {name, description} = req.body
        const newCategory = new Category ({name, description}) //Catgeory BD
        await newCategory.save()
        
        return res.status(201).json({sucess:true, data: newCategory});
       } catch (error) {
        res.status(500).json({message:error.message});
    }
}

const getallCategories = async (req, res) =>
{
    try {
        const allCategories = await Category.find()
res.status(200).json({sucess:true, data:allCategories});

    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

const getCategorybyId = async (req, res) =>
{
    try {
        const categoryId = req.params.id; // a partir de l'URL
        const category = await Category.findById(categoryId); 
if (!category)
{
    return res.status(404).json({message:"Category not found", success: false, data: null});
}

res.status(200).json({success:true, message: "Category found", data:Category});

    } catch (error) {
        res.status(500).json({message:"Failed to find Category", sucess: false, data: null});
    }
}


const updateCategory = async (req, res) =>
{
    try {
        const idUpdate = req.params.id 
        const categoryToUpdate = await Category.findByIdAndUpdate(idUpdate, req.body,{new: true});
if (!categoryToUpdate){
    return res.status(404).json({message:"category to update not found"});
}
else
res.status(200).json({sucess:true, message: "category updated", data:categoryToUpdate});

    } catch (error) {
        res.status(500).json({message:"Failed to update category".error, data: null});
    }
}

const deleteCategory = async (req,res) => 
{
    try {
        const {id} = req.params;
        const deletedCategory = await Category.findByIdAndDelete(id)
        if(!deletedCategory)
        {
          return res.status(404).json({message:"Category not found"});  
        }
        res.status(200).json({sucess:true, message: "Category deleted", data:deletedCategory});
       } catch (error) {
        res.status(500).json({message:error.message});
    }
}
module.exports = {addCategory,getallCategories,getCategorybyId,updateCategory,deleteCategory}