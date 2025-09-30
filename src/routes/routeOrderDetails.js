const router = require('express').Router();
const { getOrderDetails, getOrderDetailsByOrderID } = require('../controllers/controllerOrderDetails');

router.get('/', getOrderDetails);
router.get('/:orderID', getOrderDetailsByOrderID);

module.exports = router;