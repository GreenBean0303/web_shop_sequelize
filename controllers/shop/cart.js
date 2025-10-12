const Product = require("../../models/product");

exports.getCart = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Kasutaja pole tuvastatud",
      });
    }

    const cart = await req.user.getCart();

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Ostukorvi ei leitud",
      });
    }

    const products = await cart.getProducts();

    res.json({
      success: true,
      cart: {
        id: cart.id,
        products: products.map((product) => ({
          id: product.id,
          title: product.title,
          price: product.price,
          imageUrl: product.imageUrl,
          description: product.description,
          quantity: product.CartItem.quantity,
        })),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga ostukorvi pärimisel",
      error: error.message,
    });
  }
};

exports.postAddToCart = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Kasutaja pole tuvastatud",
      });
    }

    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Toodet ei leitud",
      });
    }

    const cart = await req.user.getCart();

    const cartProducts = await cart.getProducts({ where: { id: productId } });

    let cartItem;
    if (cartProducts.length > 0) {
      cartItem = cartProducts[0].CartItem;
      cartItem.quantity += 1;
      await cartItem.save();
    } else {
      await cart.addProduct(product, { through: { quantity: 1 } });
    }

    res.json({
      success: true,
      message: "Toode lisatud ostukorvi",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga toote lisamisel ostukorvi",
      error: error.message,
    });
  }
};

exports.postRemoveFromCart = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Kasutaja pole tuvastatud",
      });
    }

    const cart = await req.user.getCart();

    const cartProducts = await cart.getProducts({ where: { id: productId } });

    if (cartProducts.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Toodet ei leitud ostukorvis",
      });
    }

    await cart.removeProduct(cartProducts[0]);

    res.json({
      success: true,
      message: "Toode eemaldatud ostukorvist",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga toote eemaldamisel ostukorvist",
      error: error.message,
    });
  }
};
