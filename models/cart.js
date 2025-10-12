const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db");

const Cart = sequelize.define(
  "Cart",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
  },
  {
    tableName: "carts",
    timestamps: true,
  }
);

module.exports = Cart;
