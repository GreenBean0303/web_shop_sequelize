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

    Object.values(models).forEach((modelName) => {
      if (typeof modelName.associate === "function") {
        modelName.associate(models);
      }
    });

    models.sequelize = sequelize;
  }
  return models;
})();
