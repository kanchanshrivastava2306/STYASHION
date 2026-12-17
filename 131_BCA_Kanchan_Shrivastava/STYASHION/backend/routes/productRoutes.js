const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

const starterProducts = [
  {
    name: "Rose Garden Dress",
    description:
      "A graceful floral dress for brunches, celebrations, and everyday moments.",
    price: 1899,
    category: "Dresses",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=90",
    sizes: ["XS", "S", "M", "L"],
    stock: 12,
    featured: true,
  },
  {
    name: "Everyday Linen Top",
    description:
      "A breathable, easy-to-style top with a clean and relaxed silhouette.",
    price: 999,
    category: "Tops",
    image:
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=90",
    sizes: ["S", "M", "L", "XL"],
    stock: 18,
    featured: true,
  },
  {
    name: "Blush Occasion Dress",
    description:
      "A polished occasion look made for dinners, parties, and special days.",
    price: 2499,
    category: "Dresses",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=90",
    sizes: ["XS", "S", "M", "L"],
    stock: 7,
    featured: true,
  },
  {
    name: "Classic Printed Kurti",
    description:
      "A versatile printed kurti that pairs beautifully with everyday essentials.",
    price: 1299,
    category: "Kurtis",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=90",
    sizes: ["S", "M", "L", "XL"],
    stock: 15,
    featured: false,
  },
  {
    name: "Soft Neutral Co-ord",
    description:
      "A comfortable co-ord-inspired look in an understated neutral palette.",
    price: 2199,
    category: "Bottoms",
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=90",
    sizes: ["S", "M", "L"],
    stock: 9,
    featured: false,
  },
  {
    name: "Festive Elegance Set",
    description:
      "A refined ethnic-inspired outfit for festive gatherings and celebrations.",
    price: 2899,
    category: "Ethnic Wear",
    image:
      "https://images.unsplash.com/photo-1583391733956-6c78276477e3?auto=format&fit=crop&w=900&q=90",
    sizes: ["S", "M", "L", "XL"],
    stock: 6,
    featured: true,
  },
];

router.get("/", async (req, res) => {
  try {
    const { search = "", category = "" } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (search.trim()) filter.name = { $regex: search.trim(), $options: "i" };
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch products." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid product ID." });
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch product." });
  }
});

router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { name, price, category } = req.body;
    if (!name || price === undefined || !category) {
      return res
        .status(400)
        .json({ message: "Name, price, and category are required." });
    }
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res
      .status(400)
      .json({ message: error.message || "Unable to create product." });
  }
});

router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid product ID." });
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product)
      return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch (error) {
    res
      .status(400)
      .json({ message: error.message || "Unable to update product." });
  }
});

router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid product ID." });
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found." });
    res.json({ message: "Product deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete product." });
  }
});

router.post("/seed", protect, adminOnly, async (req, res) => {
  try {
    // Insert or refresh the included women's clothing catalogue by product name.
    // This also updates image URLs if the starter catalogue was seeded earlier.
    const operations = starterProducts.map((product) => {
      const fieldsForNewProduct = { ...product };
      delete fieldsForNewProduct.image;
      return {
        updateOne: {
          filter: { name: product.name },
          update: {
            $setOnInsert: fieldsForNewProduct,
            $set: { image: product.image },
          },
          upsert: true,
        },
      };
    });
    const result = await Product.bulkWrite(operations);
    res.status(201).json({
      message: "STYASHION women's clothing catalogue is ready.",
      addedOrMatched: result.upsertedCount + result.matchedCount,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Unable to load the starter clothing catalogue." });
  }
});

module.exports = router;
