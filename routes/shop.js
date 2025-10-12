const express = require("express");
const router = express.Router();
const productsController = require("../controllers/shop/products");
const cartController = require("../controllers/shop/cart");
const orderController = require("../controllers/shop/order");

router.get("/products", productsController.getProducts);
router.get("/product/:id", productsController.getProduct);

router.get("/cart", cartController.getCart);
router.post("/cart/add", cartController.postAddToCart);
router.post("/cart/remove", cartController.postRemoveFromCart);

router.post("/order/create", orderController.postCreateOrder);
router.get("/orders", orderController.getOrders);

module.exports = router;
