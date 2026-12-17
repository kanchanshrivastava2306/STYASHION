const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: [
        "Dresses",
        "Kurtis",
        "Tops",
        "Ethnic Wear",
        "Bottoms",
        "Knitwear",
        "Co-ords",
        "Outerwear",
        "Jackets",
      ],
    },
    image: { type: String, default: "" },
    sizes: { type: [String], default: ["S", "M", "L", "XL"] },
    stock: { type: Number, default: 10, min: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
