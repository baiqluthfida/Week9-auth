const express = require("express");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes.js");
const carRouter = require("./routes/carRoutes.js");

dotenv.config();
const app = express();

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/cars", carRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
