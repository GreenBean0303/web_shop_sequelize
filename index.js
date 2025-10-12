const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;

const models = require("./models");
const sequelize = models.sequelize;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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

sequelize
  .sync({ force: false })
  .then(() => {
    console.log("Andmebaas sünkroniseeritud");
    app.listen(PORT, () => {
      console.log(`Server töötab aadressil http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Viga andmebaasi sünkroniseerimisel:", err);
  });
