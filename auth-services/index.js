require("dotenv").config();

const express = require("express");
const cors = require("cors");

const sequelize =
  require("./config/database");

const authRoutes =
  require("./routes/authRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/api/auth",
  authRoutes
);

app.get("/", (req, res) => {

  res.json({
    message: "Auth Service Running"
  });

});

const PORT =
  process.env.PORT || 3003;

async function startServer() {

  try {

    await sequelize.authenticate();

    console.log(
      "✓ Database Connected"
    );

    await sequelize.sync();

    console.log(
      "✓ User Table Ready"
    );

    app.listen(PORT, () => {

      console.log(
        `✓ Auth Service running on port ${PORT}`
      );

    });

  } catch (error) {

    console.error(error);

  }

}

startServer();