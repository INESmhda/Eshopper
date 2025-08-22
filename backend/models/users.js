const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema
({ 
    fullname:{type:String},
    email:{type:String},
    password:{type:String},
    callphone:{type:Number},
    resetToken:{type:String},
    image: {type: String},
    role:{type:String, enum: ["admin","Customer","Guest"], default:"Guest"}

})
module.exports = mongoose.model("User", userSchema); // pour exporter schema