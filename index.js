const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;

const models = require("./models");
const sequelize = models.sequelize;
const User = models.users;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(async (req, res, next) => {
  try {
    const user = await User.findByPk(1);
    if (user) {
      req.user = user;
    }
    next();
  } catch (error) {
    console.error("Viga kasutaja laadimisel:", error);
    next();
  }
});

sequelize
  .sync({ force: false })
  .then(async () => {
    console.log("Andmebaas sünkroniseeritud");

    let user = await User.findByPk(1);
    if (!user) {
      user = await User.create({
        name: "Test User",
        email: "test@example.com",
      });
      console.log("Dummy kasutaja loodud:", user.name);
    } else {
      console.log("Dummy kasutaja juba olemas:", user.name);
    }

    const cart = await user.createCart();
    console.log("Cart loodud kasutajale, Cart ID:", cart.id);

    const adminRoutes = require("./routes/admin/products");
    const shopRoutes = require("./routes/shop");

    app.use("/admin", adminRoutes);
    app.use("/", shopRoutes);

    app.get("/", (req, res) => {
      res.json({
        message: "Web Shop Sequelize API",
        status: "running",
        timestamp: new Date().toISOString(),
      });
    });

    app.use((req, res) => {
      res.status(404).json({
        error: "Marsruuti ei leitud",
        path: req.path,
      });
    });

    app.listen(PORT, () => {
      console.log(`Server töötab aadressil http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Viga andmebaasi sünkroniseerimisel:", err);
  });
