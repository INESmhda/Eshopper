const Orders = require("../models/Orders");
const Cart = require ("../models/Cart");
const OrderLine = require("../models/OrderLine")

const createOrderfromCart = async (req, res) => {
    try {
        const userId = req.user.id;

        const cart = await Cart.findOne({ user: userId }).populate("items.product");
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Cart does not exist or is empty" });
        }

        let totalPrice = 0;

        // Créer la commande principale
        const newOrder = new Orders({ user: userId, Price:0 });
        await newOrder.save();

        // Créer les lignes de commande
        for (const item of cart.items) {
            const price = item.product.Price * item.quantity;
            totalPrice += price;

            const newOrderLine = new OrderLine({
                product: item.product._id,
                quantity: item.quantity,
                totalPrice: totalPrice,
                order: newOrder._id
            });

            await newOrderLine.save();
        }
            newOrder.Price = totalPrice;
            await newOrder.save();
        // Vider le panier après création de la commande
        cart.items = [];
        await cart.save();

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: newOrder
        });

    } catch (error) {
        console.error("Create Order Error:", error);
        res.status(500).json({ message: error.message });
    }
};


const getAllOrders = async (req, res) =>
{
    try {
        const orders = await Orders.find()

res.status(200).json({success:true, message: "orders found", data: orders});

    } catch (error) {
        res.status(500).json({message:"Failed to find orders", sucess: false, data: null});
    }
}
const getOrderbyId = async (req, res) =>
{
    try {
        const orderId = req.params.id 

        const order = await Orders.findById(orderId); 
if (!order){
    return res.status(404).json({message:"order not found"});
}

res.status(200).json({success:true, message: "orders found", data:order});

    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Failed to find orders", sucess: false, data: null});
    }
}

module.exports = {createOrderfromCart,getAllOrders,getOrderbyId}