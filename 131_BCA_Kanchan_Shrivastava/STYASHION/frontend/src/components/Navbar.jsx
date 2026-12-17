import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
export default function Navbar({ cartCount, user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="announcement">
        WOMEN’S FASHION • EVERYDAY ELEGANCE • YOUR STYLE
      </div>
      <nav className="navbar container">
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
        <Link to="/" className="brand" aria-label="STYASHION home">
          <img src="/styashion-logo.svg" alt="STYASHION — Women's clothing" />
        </Link>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/shop" onClick={() => setMenuOpen(false)}>
            Shop
          </NavLink>
          <NavLink to="/collections" onClick={() => setMenuOpen(false)}>
            Collections
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            Our Story
          </NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </div>
        <div className="nav-actions">
          <Link
            to={
              user?.role === "admin" ? "/admin" : user ? "/account" : "/login"
            }
            className="account-link"
          >
            {user ? user.name.split(" ")[0] : "Login"}
          </Link>
          <Link
            to="/cart"
            className="cart-link"
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            Bag <span>{cartCount}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
