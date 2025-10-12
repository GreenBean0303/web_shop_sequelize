const express = require("express");
const router = express.Router();
const productsController = require("../controllers/shop/products");

router.get("/products", productsController.getProducts);
router.get("/product/:id", productsController.getProduct);

module.exports = router;
