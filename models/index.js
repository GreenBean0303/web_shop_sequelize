const path = require("path");
const fs = require("fs");
const sequelize = require("../utils/db");
const models = {};

module.exports = (() => {
  if (!Object.keys(models).length) {
    const files = fs.readdirSync(__dirname);
    const excludeFiles = [".", "..", "index.js"];

    for (const fileName of files) {
      if (
        !excludeFiles.includes(fileName) &&
        path.extname(fileName) === ".js"
      ) {
        const modelFile = require(path.join(__dirname, fileName));
        models[modelFile.getTableName()] = modelFile;
      }
    }

    const Product = models.products;
    const User = models.users;
    const Cart = models.carts;
    const CartItem = models.cart_items;
    const Order = models.orders;
    const OrderItem = models.order_items;

    User.hasMany(Product, {
      foreignKey: "userId",
      onDelete: "CASCADE",
    });

    Product.belongsTo(User, {
      foreignKey: "userId",
      onDelete: "CASCADE",
    });

    User.hasOne(Cart, {
      foreignKey: "userId",
      onDelete: "CASCADE",
    });

    Cart.belongsTo(User, {
      foreignKey: "userId",
      onDelete: "CASCADE",
    });

    Cart.belongsToMany(Product, {
      through: CartItem,
      foreignKey: "cartId",
      onDelete: "CASCADE",
    });

    Product.belongsToMany(Cart, {
      through: CartItem,
      foreignKey: "productId",
      onDelete: "CASCADE",
    });

    User.hasMany(Order, {
      foreignKey: "userId",
      onDelete: "CASCADE",
    });

    Order.belongsTo(User, {
      foreignKey: "userId",
      onDelete: "CASCADE",
    });

    Order.belongsToMany(Product, {
      through: OrderItem,
      foreignKey: "orderId",
      onDelete: "CASCADE",
    });

    Product.belongsToMany(Order, {
      through: OrderItem,
      foreignKey: "productId",
      onDelete: "CASCADE",
    });

    Object.values(models).forEach((modelName) => {
      if (typeof modelName.associate === "function") {
        modelName.associate(models);
      }
    });

    models.sequelize = sequelize;
  }
  return models;
})();
