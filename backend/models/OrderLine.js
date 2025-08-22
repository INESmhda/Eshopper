const { default: mongoose, model } = require("mongoose");
const orderLineSchema = new mongoose.Schema({
    quantity : {type:Number},
    totalPrice : {type:Number},
    product : {type:mongoose.Schema.Types.ObjectId,
                ref: "product"},
    order : {type:mongoose.Schema.Types.ObjectId,
                ref: "order"}
})
module.exports = mongoose.model("orderLine", orderLineSchema)