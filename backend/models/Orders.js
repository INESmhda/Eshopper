const { default: mongoose } = require("mongoose");

const OrderSchema = new mongoose.Schema
({ 
    user: {type:mongoose.Schema.Types.ObjectId,
          ref:"user"},
    Orderdate: {type: Date},
    Price:{type:Number},
    statut: {type: String, enum: ["Pending", "OrdePlaced", "Orderfailed"], default: "Pending"},
    //* not needed OrderLine: [{type:mongoose.Schema.Types.ObjectId,ref:"OrderLine" }],
})
module.exports = mongoose.model("Orders", OrderSchema); // pour exporter schema