const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json({ limit: "1mb" }));
app.get("/", (req, res) =>
  res.json({ message: "Welcome to the STYASHION API" }),
);
app.get("/api/health", (req, res) =>
  res.json({
    status: "ok",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  }),
);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

async function createAdminAccount() {
  const email = String(process.env.ADMIN_EMAIL || "admin@styashion.com")
    .trim()
    .toLowerCase();

  const password = process.env.ADMIN_PASSWORD;

  if (!password || password.length < 8) {
    console.warn("Admin password is missing or too short.");
    return;
  }

  let admin = await User.findOne({ email });

  if (!admin) {
    admin = await User.create({
      name: "STYASHION Admin",
      email,
      password,
      role: "admin",
    });

    console.log("Admin account created:", email);
  } else {
    admin.password = password;
    admin.role = "admin";
    await admin.save();

    console.log("Admin account password updated:", email);
  }
}
async function startServer() {
  try {
    if (!process.env.MONGO_URI)
      throw new Error("MONGO_URI is missing. Set it in backend/.env.");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
    await createAdminAccount();
    app.listen(PORT, () => console.log(`STYASHION backend running `));
  } catch (error) {
    console.error("Could not start backend:", error.message);
    process.exit(1);
  }
}
startServer();
