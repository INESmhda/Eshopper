var http = require('http');
const express = require('express');
const mongoose = require ('mongoose');
const cors = require ('cors');
require('dotenv').config();  //Pour lire les variables d'environnement 

const app = express ();    // Creation de l'application express
app.use(express.json())
// Connecti
// on a MongoDB
//const testUser = new User ({fullname: "Ines", email: "inesmhd6@gmail.com", password : "12345"}); //creation user
//testUser.save().then(()=> {console.log("user saved")});
app.use(cors())
mongoose.connect(process.env.MONGO_URI,
    {

})
.then (()=>console.log('connection MONGOdb reussi'))
.catch ((error)=>console.error('error de connection mongoDB', error))
app.get('/',(req,res)=> // expression route , le navig par defaut s'oriente vers path "/"
    {
    res.send ("Hello World!")

});

const User = require("./models/users");
// example de route post pour creer un utilisateur

/*  app.post("/add",async(req,res)=>
    {try {
        const user = new User (req.body);
        await user.save ()
        res.status (201).json(user)
        
    } catch (error) {res.status(400).json({message:error.message})
        
    }

}) */ 
// le retour  API REST (ligne 27 > ligne 37)

const UserRoute = require ('./Routes/UserRoute');
const ProductRoute = require ('./Routes/ProductRoute');
const OrdersRoute = require ('./Routes/OrdersRoute');
const SubCategory = require ('./Routes/SubCategory');
app.use("/SubCatgeory",SubCategory);
app.use("/users",UserRoute);
app.use("/products",ProductRoute);
app.use("/Orders",OrdersRoute);
const WhishList = require ('./Routes/WhishList');
app.use("/whishlist", WhishList);

const addBill = require ('./Routes/Bill');
app.use("/Bill", addBill);

const CategoryRoute = require('./Routes/CategoryRoute'); // creation instance 
app.use("/Categories", CategoryRoute);

const CartRoute = require('./Routes/CartRoute');
app.use("/Cart", CartRoute);

app.use('/uploads', express.static('uploads'));

app.listen(5000,()=>
    {
console.log('Serveur express demaré sur le Port: 5000')
})
