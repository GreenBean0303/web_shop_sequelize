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

    User.hasMany(Product, {
      foreignKey: "userId",
      onDelete: "CASCADE",
    });

    Product.belongsTo(User, {
      foreignKey: "userId",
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
