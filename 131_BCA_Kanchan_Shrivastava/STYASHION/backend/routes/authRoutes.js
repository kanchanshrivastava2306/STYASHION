const express = require("express");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const router = express.Router();

function safeUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

router.post("/register", async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill in every field." });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: "Enter a valid email address." });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "Password must contain at least 8 characters." });
    }
    if (await User.findOne({ email })) {
      return res.status(409).json({ message: "An account with this email already exists. Please log in." });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: "customer"
    });
    res.status(201).json({ user: safeUser(user) });
  } catch (error) {
    res.status(500).json({ message: "Unable to create your account right now." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const user = await User.findOne({ email });

    if (!user || password !== user.password) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }
    res.json({ user: safeUser(user) });
  } catch (error) {
    res.status(500).json({ message: "Unable to log in right now." });
  }
});

router.get("/me", protect, (req, res) => res.json({ user: safeUser(req.user) }));
module.exports = router;
