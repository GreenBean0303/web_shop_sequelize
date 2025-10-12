const express = require("express");
const router = express.Router();
const productsController = require("../controllers/shop/products");
const cartController = require("../controllers/shop/cart"); // ← LISATUD!

router.get("/products", productsController.getProducts);
router.get("/product/:id", productsController.getProduct);

router.get("/cart", cartController.getCart);
router.post("/cart/add", cartController.postAddToCart);
router.post("/cart/remove", cartController.postRemoveFromCart);

module.exports = router;
