const { default: mongoose } = require("mongoose");
const SubCategory = require("./SubCategory");

const productschema = new mongoose.Schema
(
    {
    name: {type:String},
    description:{type: String },
    image:{type: String },
    Price:{type: Number},
    Category:{type:mongoose.Schema.Types.ObjectId},
    SubCategory: {type : mongoose.Types.ObjectId},

    }
)
module.exports = mongoose.model("Products", productschema)