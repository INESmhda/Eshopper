const { default: mongoose } = require("mongoose");
const BillSchema = new mongoose.Schema
( { 
  
    user : {type:mongoose.Schema.Types.ObjectId, ref:"User"}, 
    ref : {type:Number},
    order : {type:mongoose.Schema.Types.ObjectId, ref:"Orders"},
    status: {type:String, enum : ["Paid", "Pending",], default : "Pending"},
    amount: {type:Number}

    }
)
module.exports = mongoose.model("Bill", BillSchema)