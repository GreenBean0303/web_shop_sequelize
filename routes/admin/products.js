const express = require("express");
const router = express.Router();
const productsController = require("../../controllers/admin/products");

router.post("/product/add", productsController.postAddProduct);
router.get("/products", productsController.getProducts);
router.get("/product/:id", productsController.getProduct);
router.put("/product/:id", productsController.updateProduct);
router.delete("/product/:id", productsController.deleteProduct);

module.exports = router;
