
const { default: mongoose } = require("mongoose");



const SubCategoryschema = new mongoose.Schema
(
    {
    name : {type: String, unique:true, required:true}, 
    Category : [{
        type : mongoose.Types.ObjectId,
        ref : "Category"
    }],
    Product : [{type : mongoose.Types.ObjectId,
        ref : "Products"}],

    }
)
module.exports = mongoose.model("SubCategory", SubCategoryschema)