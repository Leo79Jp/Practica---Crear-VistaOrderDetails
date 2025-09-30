const {DataTypes} = require('sequelize');
const sequelize = require('../config/connection');

const VistaOrderDetails = sequelize.define('vistaOrderDetails', {
    OrderID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    ProductID: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    Discount: {
        type: DataTypes.STRING,
        allowNull: false
    },
    UnitPrice: {
        type: DataTypes.DOUBLE,
        allowNull: false
    },
    Quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    ProductName: {
        type: DataTypes.STRING,
        allowNull: false
    },
}, {
    tableName: 'vistaOrderDetails',
    timestamps: false
}); 

module.exports = VistaOrderDetails;

