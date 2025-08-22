const Bill = require("../models/Bill");
const Orders = require("../models/Orders");

const addBill = async (req,res) =>
{
    try {
        const {orderId} = req.body;
        const userId = req.user.id;
        
        const order = await Orders.findById(orderId);
        if(!order)
        {
            return res.status(404).json({message: "order not found "});
        }
        const bill = new Bill (
            {
                user: userId,
                order: order._id,
                amount: order.totalprice,
                status: "Pending"
            }
        );
        await bill.save();
    res.status(201).json({
      success: true,
      message: "Facture créée avec succès",
      data: bill
    });
    } catch (error) {
        res.status(400).json ({
      success: false,
      message: "Erreur création facture : " + error.message,
      data: null
    });
        
    }
}

const getBillById = async (req, res) => {
  const billId = req.params.id;
  console.log("Bill ID reçu :", billId);
  try {
    const bill = await Bill.findById(billId)
      .populate('order')
      .populate('user', 'username email');
    if (!bill) {
      return res.status(404).json({ success: false, message: "Facture introuvable" });
    }
    res.status(200).json({
      success: true,
      message: "Facture récupérée avec succès",
      data: bill
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération de la facture : ",
      error: err.message
    });
  }
  
};

module.exports = {addBill,getBillById};