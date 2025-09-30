const express = require("express");
const app = express();

const routerOrderDetails = require("./src/routes/routeOrderDetails");

process.loadEnvFile();
const port = process.env.PORT || 3000;

const sequelize = require("./src/config/connection");

app.use(express.json());

let dbOk = false;
app.use(async (req, res, next) => {
  try {
    if (!dbOk) {
      await sequelize.authenticate();
      dbOk = true;
    }
    next();
  } catch (error) {
    console.error("Database connection error:", error);
    res
      .status(500)
      .send({ error: "Database connection error", description: error.message });
  }
});

app.use("/orderDetails", routerOrderDetails);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});
