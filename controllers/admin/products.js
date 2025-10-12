const Product = require("../../models/product");

exports.postAddProduct = async (req, res) => {
  try {
    const { title, price, imageUrl, description } = req.body;

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Kasutaja pole autentitud",
      });
    }

    const product = await Product.create({
      title,
      price,
      imageUrl,
      description,
      userId: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Toode edukalt lisatud",
      product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga toote lisamisel",
      error: error.message,
    });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();

    res.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga toodete pärimisel",
      error: error.message,
    });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Toodet ei leitud",
      });
    }

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga toote pärimisel",
      error: error.message,
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, price, imageUrl, description } = req.body;
    const { edit } = req.query;

    if (edit !== "true") {
      return res.status(403).json({
        success: false,
        message: "Redigeerimise luba puudub",
      });
    }

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Toodet ei leitud",
      });
    }

    await product.update({
      title: title || product.title,
      price: price || product.price,
      imageUrl: imageUrl || product.imageUrl,
      description: description || product.description,
    });

    res.json({
      success: true,
      message: "Toode edukalt uuendatud",
      product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga toote uuendamisel",
      error: error.message,
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Toodet ei leitud",
      });
    }

    await product.destroy();

    res.json({
      success: true,
      message: "Toode edukalt kustutatud",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Viga toote kustutamisel",
      error: error.message,
    });
  }
};
