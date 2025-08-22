const {default:mongoose} = require("mongoose");
const User = require("../models/users");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const sendEmail = require ("../Utils/sendEmail") 

const register = async (req,res)=> {
 try {
    const {fullname, password, email, callphone, role} =req.body;
    const userexist = await User.findOne ({email});
    if (userexist)
        {
return res.status(400).json({sucess: false, message: "email exists"})
    }
    //hacher le mot de pass
    const hashedpassword = await bcrypt.hash(password,10);
    //creer nv utilisateur
    const newuser = new User ({fullname, password: hashedpassword, email, callphone, role})
    //Engregistrer dans la BD
    await newuser.save()
    return res.status(201).json({message: `Welcome ${newuser.fullname}` , data:newuser}) // creation 201 et pour get 200
     } 
    catch (error)
     {
        res.status(400).json({message:error.message})
     }
    }

const generateAccessToken = (user)=>
{
    return jwt.sign({id:user._id, role:user.role}, process.env.AccessTokenKey, {expiresIn:"24h"});
//*return jwt.sign({id:user._id, role:user.role}, process.env.AccessToken, {expiresIn:"24h"}) // creation de Token
}
const generateRefreshToken = (user)=>
{
return jwt.sign({id:user._id}, process.env.RefreshTokenKey, {expiresIn:"50h"}) // creation de RefreshToken
}
let RefreshTokens = [];
const login = async(req, res) => // authentification 
    {
try 
{const {email, password} = req.body
const user = await User.findOne({email})           // User c'est la Base de donnée                
    if 
    (!user)
    {
    res.status(400).json({message:"email does not exist"})
    }

    else
    {
        const pass = await bcrypt.compare(password,user.password)
        if (!pass) 
            {
                res.status(400).json({message:"wrong password"})
            }
    const AccessToken = generateAccessToken (user);
    const RefreshToken = generateRefreshToken (user);
    RefreshTokens.push(RefreshToken)
    res.status(200).json
    ({
        message:"correct email and password", 
        AccessToken:AccessToken, 
        RefreshToken:RefreshToken, 
        data:user
    })
    }
} catch (error) 
{                
    res.status(400).json
    ({
        message:"user doesn't exist"+ error
    })
}
}
const logout = async(req,res) =>
{ 
    const RefreshToken = req.body
    try {
        RefreshTokens = await RefreshTokens.filter(Token=>Token!==RefreshToken)
        res.status(200).json({message : " deconnexion reussi"})
    } catch (error) {
        res.status(500).json
    ({
        message:"erreur de deconexion "})
    }
    }

    const forgotPassword = async (req, res) => 
        {
const{email} = req.body
try {
    console.log("Received email:", email);
    const user = await User.findOne({email});
    console.log("User  found:", user);
    if(!user)
    {
        return res.status(400).json({message:"email does not exist"})
    }
    const token = jwt.sign({id:user._id}, process.env.AccessTokenKey,{ expiresIn:"1h"}) //creation Token, _id syntax mongoDB
    user.resetToken = token 
    await user.save () // on va stocker token dans la BD
    const resetLink = `http://localhost:3000/resetPassword/${user.id}/${token}`
    const htmlMessage = `<h2> Hello ${user.fullname}</h2> 
    <p> please use this link to reset password </p>
     <a href="${resetLink}"> ${resetLink} </a>` 
     const subject = "Reset your password";
     const emailSent = await sendEmail(user.email,subject,htmlMessage)
    if (emailSent)
    {
       return res.status(200).json({message: "email reset sucessfully"})
    }
    else 
    {
    return res.status(500).json({message: "email reset failed"})
    }
    
} catch (error)
 {
   return res.status(500).json({message:error.message})
}

    }
const resetPassword = async (req, res) => {
    const {newPassword} = req.body
    const {token} =req.params
    try {
    const decoded = jwt.verify(token,process.env.AccessTokenKey)
    const user = await User.findById(decoded.id)
if(!user)
{
    return res.status(400).json({error:"user not found"})
}
const hashedpassword = await bcrypt.hash(newPassword,10)
user.password = hashedpassword
user.resetToken = null
await user.save()
return res.status(200).json({message:"password reset sucessfully"})

}
catch (error)
{
return res.status(500).json({message : error.message})
}
}

const getUser = async (req,res) => {
    try {
        const userId = req.user.id
        const user = await User.findById(userId);
    if(!user) {
        return res.status(404).json({success: false, message: "User not found"});
    }
    res.status(200).json({ success: true, data: user });
    }
     catch (error) {
         console.error(error);
    res.status(500).json({ success: false, message:error.message });
    } 
}
const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { fullname, email, password } = req.body;
    const updatedData = { fullname, email };
    // Si l'image est envoyée avec le champ 'image' (via multer)
    if (req.file) {
      // Ici tu peux stocker juste le nom ou le chemin complet
      updatedData.image = `/uploads/users/${req.file.filename}`;
    }
    // Si mot de passe présent, on le hashe
    if (password) {
      updatedData.password = await bcrypt.hash(password, 10);
    }
    // Mise à jour du profil
    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      updatedData,
      { new: true }
    ).select('-password');
    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.status(200).json({
      success: true,
      message: 'Profile updated',
      data: updatedUser
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: err.message
    });
  }
};












module.exports = {register,login, logout, forgotPassword, resetPassword, getUser, updateUserProfile};
