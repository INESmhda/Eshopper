const { default: mongoose } = require("mongoose");

const Categoryschema = new mongoose.Schema
(
    {
    name : {type: String, unique:true, required:true}, 
    description:{type: String },
    
SubCategory : [{
        type : mongoose.Types.ObjectId,
        ref : "SubCategory"
    }],
    }
)
module.exports = mongoose.model("Category", Categoryschema)