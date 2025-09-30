const VistaOrderDetails = require('../models/vistaOrderDetails');

const getOrderDetails = async (req, res) => {
  try {
    const orderDetails = await VistaOrderDetails.findAll({
        order: [['ProductID', 'DESC']]
    });
    res.send(orderDetails);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Internal Server Error", description: error.message });
  }
};

const getOrderDetailsByOrderID = async (req, res) => {
    try {
        const {orderID} = req.params;
        const orderDetails = await VistaOrderDetails.findByPk(orderID);
        if (!orderDetails) {
            res.status(404).send({ error: "Not Found", description: "Order not found" });
            return;
        }
        res.json(orderDetails);
    } catch (error) {
        res.status(500).send({ error: "Internal Server Error", description: error.message });
    }
};  

module.exports = {
  getOrderDetails, getOrderDetailsByOrderID
};