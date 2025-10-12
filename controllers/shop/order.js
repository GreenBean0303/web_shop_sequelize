exports.postCreateOrder = async (req, res) => {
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

    const cartProducts = await cart.getProducts();

    if (cartProducts.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Ostukorv on tühi",
      });
    }

    const order = await req.user.createOrder();

    for (const product of cartProducts) {
      await order.addProduct(product, {
        through: { quantity: product.CartItem.quantity },
      });
    }

    await cart.setProducts([]);

    res.status(201).json({
      success: true,
      message: "Tellimus edukalt vormistatud",
      order: {
        id: order.id,
        createdAt: order.createdAt,
        itemCount: cartProducts.length,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga tellimuse vormistamisel",
      error: error.message,
    });
  }
};

exports.getOrders = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Kasutaja pole tuvastatud",
      });
    }

    const orders = await req.user.getOrders();

    const ordersWithProducts = await Promise.all(
      orders.map(async (order) => {
        const products = await order.getProducts();
        return {
          id: order.id,
          createdAt: order.createdAt,
          products: products.map((product) => ({
            id: product.id,
            title: product.title,
            price: product.price,
            imageUrl: product.imageUrl,
            quantity: product.OrderItem.quantity,
          })),
        };
      })
    );

    res.json({
      success: true,
      count: ordersWithProducts.length,
      orders: ordersWithProducts,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga tellimuste pärimisel",
      error: error.message,
    });
  }
};
