const { default: mongoose } = require("mongoose");
const CartitemSchema = new mongoose.Schema( { // definition de cartitemSchema represente les produits, items: list des produits
    product : {type: mongoose.Schema.Types.ObjectId, ref: "Products"},
    quantity : {type: Number}
})
const Cartschema = new mongoose.Schema
(
    {
    user : {type:mongoose.Schema.Types.ObjectId, ref:"user"}, 
    items: [CartitemSchema]
    

    }
)
module.exports = mongoose.model("Cart", Cartschema)