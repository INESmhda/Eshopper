const Products = require("../models/Products");
const getallProducts = async (req, res) =>
{
    try {
        const products = await Products.find()
res.status(200).json({sucess:true, message: "Products found", data:products});

    } catch (error) {
        res.status(500).json({message:"Failed to find products", sucess: false, data: null});
    }
}

const getProductbyId = async (req, res) =>
{
    try {
        const productId = req.params.id // a partir de l'URL
        const product = await Products.findById(productId); //products is models
if (!product){
    return res.status(404).json({message:"product not found"});
}

res.status(200).json({sucess:true, message: "Products found", data:product});

    } catch (error) {
        res.status(500).json({message:"Failed to find product", sucess: false, data: null});
    }
}

const deleteProduct = async (req,res) => 
{
    try {
        const {id} = req.params;
        const product = await Products.findByIdAndDelete(id)
        if(!product)
        {
          return res.status(404).json({message:"product not found"});  
        }
        res.status(200).json({sucess:true, message: "Products deleted", data:product});
       } catch (error) {
        res.status(500).json({message:error.message});
    }
}


const createProduct = async (req,res) => 
{
    try {
        const {name, description, Price, Category} = req.body;
        const image = req.file ? req.file.filename: null; // condition upload existing file only 
        const product = new Products({name, description, Price, Category, image})
        await product.save()
        res.status(201).json({sucess:true, message: "Product created sucessfully", data: product});
       } catch (error) {
        res.status(500).json({message:error.message});
    }
}


const updateProduct = async (req, res) =>
{
    try {
        const idUpdate = req.params.id 
        const productToUpdate = await Products.findByIdAndUpdate(idUpdate, req.body,{new: true});
if (!productToUpdate){
    return res.status(404).json({message:"product to update not found"});
}
else
res.status(200).json({sucess:true, message: "Products updated", data:productToUpdate});

    } catch (error) {
        res.status(500).json({message:"Failed to update product".error, data: null});
    }
}
module.exports = {getallProducts, getProductbyId, deleteProduct, createProduct, updateProduct};