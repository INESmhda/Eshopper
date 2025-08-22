const WhishList = require ("../models/whishList")

const addProductToWishlist = async (req, res) => {
  const userId = req.user.id;
  const { productId } = req.body;
  try {
    let wishlist = await WhishList.findOne({ user: userId });
    if (!wishlist) {
      wishlist = new WhishList({ user: userId, products: [] });
    }
    if (wishlist.products.includes(productId)) {
      return res.status(400).json({ message: "Produit déjà dans la wishlist" });
    }
    wishlist.products.push(productId);
    await wishlist.save();
    res.status(200).json({ message: "Produit ajouté à la wishlist", wishlist });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de l'ajout", error: error.message });
  }
};
//+ GET WHISHLIST & REMOVE PRODUCT

const getWhishList = async (req, res) => {

    try {
        const userId = req.user.id
        const whishList = await WhishList.findOne({user: userId}).populate("products"); 
        console.log(userId,whishList)
     if(!whishList){
 return res.status(404).json({message: "No whishlist found"})
     }
       
        res.status(200).json({success:true, message: "whishlist found", data:whishList.products});
    
    } catch (error) {
        res.status(500).json({message:error.message, success: false, data: null});
    }
}    
const RemoveFromWhishList = async (req, res) => {
    try {
        const userId = req.user.id;
        const productId = req.params.productId;
        const whishList = await WhishList.findOne({user: userId});

        if(!whishList){
            return res.status(400).json({success:true, message: "whishlist not found", data:whishList.products})
        }
         whishList.products = WhishList.products.filter(
      (prodId) => prodId.toString() !== productId
    );

    await WhishListishlist.save();

    return res.status(200).json({
      success: true,
      message: "Product removed from wishlist",
      data: whishList.products,
    });
        
} catch (error) {
        res.status(500).json({message:error.message, success: false, data: null});
    }
}
module.exports = {addProductToWishlist,getWhishList,RemoveFromWhishList}