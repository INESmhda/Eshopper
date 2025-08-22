const Cart = require("../models/Cart");
const addToCart = async (req, res) => {
  const userId = req.user.id;
  const {productId, quantity} = req.body;
  try {
    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }
    const itemIndex = cart.items.findIndex(
  item => item.product && item.product.toString() === productId
);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }
    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Erreur ajout au panier', error: err.message });
  }
};

const RemoveFromCart = async (req,res) => 
{
const userId = req.user.id;
const {productId} = req.body;
try {
    const cart = await Cart.findOne({user: userId});
    if(!cart) {
        return res.status(404).json({message:"Cart doesn't exist"})
    }
    cart.items = cart.items.filter(item => item.product.toString()!==productId) // filtrer les items dans Cart et remve product with that id et retourn le rest des produits
    await cart.save()
    res.status(200).json({data: cart, success: true, message:"Product removed from Cart"})

} catch (error) {
   return res.status(400).json({message:"remove from failed"})
}
}
const updateCart = async (req, res)=> {
    const productId = req.params.id; // a partir de parametre de url
    const userId = req.user.id; // id a partir de token
    const { quantity } = req.body;
    try {

       //* const Cart = Cart.findOne({user:userId})
        const cart = await Cart.findOne({ user: userId });
        if(!cart)
        {
            return res.status(404).json({message: "Cart doesn't exist"});
        }
        const item = cart.items.find(item => item.product.toString()===productId);
        if(!item) {
            return res.status(404).json({message: "product doesn't exist"});
        }
       
            item.quantity += quantity // += ajoute et donne la valeur: concaténation
            await cart.save();
             return res.status(200).json({data: cart, success:true, message:"Cart Updated"}); 
       
    } catch (error) {
        console.error("Update Cart Error:", error);
        return res.status(400).json({message:"update Cart doesn't work"})
    }
}
const getCart = async (req, res) => {

    try {
        const userId = req.user.id
        const cart = await Cart.findOne({user: userId}).populate("items.product") // creation instance cart
     if(!cart){
 return res.status(404).json({message: "cart empty"})
     }
       
        res.status(200).json({sucess:true, message: "Cart details found", data:cart});
    
    } catch (error) {
        res.status(500).json({message:"Failed to find Cart details", sucess: false, data: null});
    }
}    
module.exports = {addToCart, RemoveFromCart,updateCart,getCart};