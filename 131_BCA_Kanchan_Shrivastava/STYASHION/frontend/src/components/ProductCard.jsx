import { useState } from "react";
import { Link } from "react-router-dom";
const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

export default function ProductCard({ product, onBuy }) {
  const [broken, setBroken] = useState(false);
  const hasImage = product.image && !broken;

  if (!hasImage && !product.image) return null;

  return (
    <article
      className="product-card"
      style={broken ? { display: "none" } : undefined}
    >
      <Link to={`/product/${product._id}`} className="product-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={() => setBroken(true)}
        />
        {product.featured && (
          <span className="product-badge">CURATED PICK</span>
        )}
      </Link>
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <Link to={`/product/${product._id}`} className="product-name">
            {product.name}
          </Link>
        </div>
        <strong>{money(product.price)}</strong>
      </div>
      <button
        className="add-button"
        disabled={product.stock < 1}
        onClick={() => onBuy(product, product.sizes?.[0] || "M")}
      >
        Add to bag <span>＋</span>
      </button>
    </article>
  );
}
