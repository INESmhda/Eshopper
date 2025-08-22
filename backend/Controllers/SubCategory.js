
const SubCategory = require("../models/SubCategory");

const addSubCategory = async (req, res) => 
{
    try {
        
        
        const newSubCategory = new SubCategory
         ({
            name:req.body.name, 
            description:req.body.description,
            Category:req.body.Category,
            Product:req.body.Product
        }) //Catgeory BD
        await newSubCategory.save()
        
        return res.status(201).json({sucess:true, data: newSubCategory});
       } catch (error) {
        res.status(500).json({message:error.message});
    }
}

const getallSubCategories = async (req, res) =>
{
    try {
        const allSubCategories = await SubCategory.find().populate("Category").populate("Product")
res.status(200).json({sucess:true, data:allSubCategories});

    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
const getSubCategorybyId = async (req, res) =>
{
    try {
        const SubcategoryId = req.params.id; // a partir de l'URL
        const Subcategory = await Category.findById(SubcategoryId); 
if (!Subcategory)
{
    return res.status(404).json({message:"SubCategory not found", success: false, data: null});
}

res.status(200).json({success:true, message: "SubCategory found", data:Category});

    } catch (error) {
        res.status(500).json({message:"Failed to find SubCategory", sucess: false, data: null});
    }
}
const updateSubCategory = async (req, res) =>
{
    try {
        const idUpdate = req.params.id 
        const SubcategoryToUpdate = await SubCategory.findByIdAndUpdate(idUpdate, req.body,{new: true});
if (!SubcategoryToUpdate){
    return res.status(404).json({message:"Subcategory to update not found"});
}
else
res.status(200).json({sucess:true, message: "Subcategory updated", data:SubcategoryToUpdate});

    } catch (error) {
        res.status(500).json({message:"Failed to update Subcategory".error, data: null});
    }
}
const deleteSubCategory = async (req,res) => 
{
    try {
        const {id} = req.params;
        const deletedSubCategory = await SubCategory.findByIdAndDelete(id)
        if(!deletedSubCategory)
        {
          return res.status(404).json({message:"SubCategory not found"});  
        }
        res.status(200).json({sucess:true, message: "SubCategory deleted", data:deletedSubCategory});
       } catch (error) {
        res.status(500).json({message:error.message});
    }
}
module.exports = {addSubCategory,getallSubCategories,getSubCategorybyId,updateSubCategory,deleteSubCategory}