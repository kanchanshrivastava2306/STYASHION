const express = require("express");
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/auth");
const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (
      !Array.isArray(items) ||
      !items.length ||
      !String(shippingAddress || "").trim()
    )
      return res
        .status(400)
        .json({ message: "Add items and a delivery address." });
    const orderItems = [];
    let total = 0;
    for (const item of items) {
      if (
        !mongoose.isValidObjectId(item.productId) ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) < 1
      )
        return res
          .status(400)
          .json({ message: "One of the order items is invalid." });
      const product = await Product.findById(item.productId);
      if (!product)
        return res
          .status(404)
          .json({ message: "A product in your bag is no longer available." });
      if (product.stock < Number(item.quantity))
        return res
          .status(400)
          .json({ message: `${product.name} does not have enough stock.` });
      await Product.updateOne(
        { _id: product._id },
        { $inc: { stock: -Number(item.quantity) } },
      );
      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        size: item.size,
        quantity: Number(item.quantity),
      });
      total += product.price * Number(item.quantity);
    }
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      total,
      shippingAddress: String(shippingAddress).trim(),
    });
    res.status(201).json({ message: "Your order has been placed.", order });
  } catch (error) {
    console.error("Order error:", error);
    res
      .status(500)
      .json({ message: "Unable to place this order: " + error.message });
  }
});
router.get("/mine", protect, async (req, res) => {
  try {
    res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
  } catch (error) {
    res.status(500).json({ message: "Unable to load your orders." });
  }
});
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    res.json(
      await Order.find().populate("user", "name email").sort({ createdAt: -1 }),
    );
  } catch (error) {
    res.status(500).json({ message: "Unable to load orders." });
  }
});
router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const allowed = [
      "Placed",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];
    if (!allowed.includes(req.body.status))
      return res.status(400).json({ message: "Invalid order status." });
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true },
    );
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Unable to update order status." });
  }
});
module.exports = router;
