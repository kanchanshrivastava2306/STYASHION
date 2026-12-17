import { useEffect, useMemo, useState } from "react";
import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import api from "./api";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

const fallbackImage =
  "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=90";
const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

function Home({ onBuy }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/products")
      .then((r) => setProducts(r.data))
      .catch(() =>
        setError("Start the backend and connect MongoDB to load products."),
      );
  }, []);
  const featured = products.filter((p) => p.featured).slice(0, 4);
  return (
    <main>
      <section className="hero hero-full-photo">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2000&q=90"
          alt="Women's fashion editorial, full image"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow light">DRESS LIKE YOU MEAN IT</p>
          <h1>
            Find the pieces
            <br />
            that feel like <em>you.</em>
          </h1>
          <p>Thoughtful styles for every version of you.</p>
          <Link to="/shop" className="button button-light">
            Explore the collection <span>↗</span>
          </Link>
        </div>
        <div className="hero-note">NEW SEASON / NEW FEELING</div>
      </section>
      <section className="intro container">
        <p className="eyebrow">MADE FOR YOUR MOMENTS</p>
        <h2>
          Style that feels <em>personal.</em>
        </h2>
        <p>
          From everyday essentials to outfits for something special — discover
          pieces that feel like you.
        </p>
      </section>
      <section className="products-section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A FEW GOOD THINGS</p>
            <h2>Our favourites</h2>
          </div>
          <Link to="/shop" className="text-link">
            Shop everything ↗
          </Link>
        </div>
        {error && <p className="notice">{error}</p>}
        {!products.length && !error && (
          <p className="muted">Loading the collection…</p>
        )}
        {!!products.length && (
          <div className="product-grid">
            {(featured.length ? featured : products.slice(0, 4)).map((p) => (
              <ProductCard key={p._id} product={p} onBuy={onBuy} />
            ))}
          </div>
        )}
      </section>
      <section className="home-promo">
        <div>
          <p className="eyebrow">THE EVERYDAY EDIT</p>
          <h2>
            Make room for
            <br />
            <em>your new favourites.</em>
          </h2>
          <Link to="/collections" className="button button-dark">
            Explore collections ↗
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1000&q=90"
          alt="Women's contemporary outfit"
          loading="lazy"
        />
      </section>
      <section className="quote-band">
        <p className="eyebrow">A NOTE TO YOURSELF</p>
        <h2>
          Wear what makes you
          <br />
          <em>feel wonderful.</em>
        </h2>
        <Link to="/shop" className="button button-dark">
          Find your style ↗
        </Link>
      </section>
    </main>
  );
}

function Shop({ onBuy }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [error, setError] = useState("");
  const [params] = useSearchParams();
  useEffect(() => {
    if (params.get("category")) setCategory(params.get("category"));
  }, [params]);
  useEffect(() => {
    api
      .get("/products")
      .then((r) => setProducts(r.data))
      .catch(() =>
        setError("Unable to load products. Check the backend and MongoDB."),
      );
  }, []);
  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) &&
          (category === "All" || p.category === category),
      ),
    [products, search, category],
  );
  return (
    <main className="page-shell container">
      <div className="page-title">
        <p className="eyebrow">THE STYASHION EDIT</p>
        <h1>Shop the collection</h1>
        <p>Good clothes. Great moods. Your kind of style.</p>
      </div>
      <div className="shop-tools">
        <label className="search-box">
          <span>⌕</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your next favourite…"
          />
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          {["All", "Dresses", "Kurtis", "Tops", "Ethnic Wear", "Bottoms"].map(
            (x) => (
              <option key={x}>{x}</option>
            ),
          )}
        </select>
      </div>
      {error && <p className="notice">{error}</p>}
      <p className="results-count">{filtered.length} pieces to explore</p>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p._id} product={p} onBuy={onBuy} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No pieces found just yet.</h2>
          <p>Try another search or category.</p>
          <button
            className="button button-dark"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}

function Collections() {
  const categories = [
    {
      name: "Dresses",
      tagline: "A little moment, made special.",
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=90",
    },
    {
      name: "Kurtis",
      tagline: "Everyday comfort with a twist.",
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=90",
    },
    {
      name: "Tops",
      tagline: "Easy pieces, endless outfits.",
      image:
        "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=90",
    },
    {
      name: "Ethnic Wear",
      tagline: "Tradition with your own touch.",
      image:
        "https://images.unsplash.com/photo-1583391733956-6c78276477e3?auto=format&fit=crop&w=900&q=90",
    },
    {
      name: "Bottoms",
      tagline: "Your outfit starts here.",
      image:
        "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=90",
    },
  ];
  return (
    <main className="page-shell container">
      <div className="page-title">
        <p className="eyebrow">FIND YOUR FEELING</p>
        <h1>Shop by collection</h1>
        <p>Explore the styles you reach for again and again.</p>
      </div>
      <div className="collection-grid">
        {categories.map((c) => (
          <Link
            className="collection-card"
            key={c.name}
            to={`/shop?category=${encodeURIComponent(c.name)}`}
          >
            <img
              src={c.image}
              alt={`${c.name} women's collection`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = fallbackImage;
              }}
            />
            <div>
              <p className="eyebrow">THE COLLECTION</p>
              <h2>{c.name}</h2>
              <p>{c.tagline}</p>
              <span>Explore ↗</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

function About() {
  return (
    <main className="page-shell container">
      <div className="story-layout">
        <img
          src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=90"
          alt="A thoughtfully styled women's outfit"
        />
        <div>
          <p className="eyebrow">A LITTLE ABOUT US</p>
          <h1>
            Style should feel
            <br />
            <em>like your own.</em>
          </h1>
          <p>
            STYASHION is a women's clothing destination built around personal
            style, everyday confidence, and pieces that work for real life.
          </p>
          <p>
            From easy essentials to festive favourites, we make it simple to
            discover a look that feels comfortable, expressive, and completely
            yours.
          </p>
          <Link to="/shop" className="button button-dark">
            Find your style ↗
          </Link>
        </div>
      </div>
      <div className="values-row">
        <div>
          <span>01</span>
          <h3>Wear your way</h3>
          <p>Personal style, without the rules.</p>
        </div>
        <div>
          <span>02</span>
          <h3>Made for moments</h3>
          <p>Pieces for ordinary days and special plans.</p>
        </div>
        <div>
          <span>03</span>
          <h3>Easy to explore</h3>
          <p>A considered collection, all in one place.</p>
        </div>
      </div>
    </main>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <main className="page-shell container">
      <div className="page-title">
        <p className="eyebrow">WE’RE HERE FOR YOU</p>
        <h1>Let’s talk style.</h1>
        <p>Questions about a product or an order? Send us a message.</p>
      </div>
      <form
        className="form-card contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <label>
          Your name
          <input required placeholder="Enter your name" />
        </label>
        <label>
          Email address
          <input required type="email" placeholder="you@example.com" />
        </label>
        <label>
          How can we help?
          <select defaultValue="Product enquiry">
            <option>Product enquiry</option>
            <option>Order support</option>
            <option>Returns and sizing</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Your message
          <textarea required rows="5" placeholder="Write your message here…" />
        </label>
        <button className="button button-dark" type="submit">
          Send message ↗
        </button>
        {sent && (
          <p className="success-message">
            Thanks for reaching out. This demo form is ready to connect to a
            messaging service.
          </p>
        )}
      </form>
    </main>
  );
}

function ProductDetails({ onBuy }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [size, setSize] = useState("M");
  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((r) => {
        setProduct(r.data);
        setSize(r.data.sizes?.[0] || "M");
      })
      .catch(() => setError("This product could not be found."));
  }, [id]);
  if (error)
    return (
      <main className="page-shell container empty-state">
        <h2>{error}</h2>
        <Link to="/shop" className="button button-dark">
          Back to shop
        </Link>
      </main>
    );
  if (!product)
    return (
      <main className="page-shell container">
        <p className="muted">Loading product…</p>
      </main>
    );
  return (
    <main className="detail-layout container">
      <div className="detail-image">
        <img
          src={product.image || fallbackImage}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = fallbackImage;
          }}
        />
      </div>
      <div className="detail-copy">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="detail-price">{money(product.price)}</p>
        <p className="detail-description">{product.description}</p>
        <p className="field-label">SELECT SIZE</p>
        <div className="size-options">
          {(product.sizes || ["S", "M", "L", "XL"]).map((s) => (
            <button
              key={s}
              className={size === s ? "size-option selected" : "size-option"}
              onClick={() => setSize(s)}
            >
              {s}
            </button>
          ))}
        </div>
        <p className="stock-note">
          {product.stock > 0
            ? `${product.stock} available`
            : "Currently out of stock"}
        </p>
        <button
          className="button button-dark full-button"
          disabled={product.stock < 1}
          onClick={() => onBuy(product, size)}
        >
          Buy this item — {money(product.price)}
        </button>
        <p className="small-note">Log in to continue with your purchase.</p>
      </div>
    </main>
  );
}

function Cart({ cart, updateQuantity, removeItem, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <main className="page-shell container">
      <div className="page-title">
        <p className="eyebrow">YOUR LITTLE FINDS</p>
        <h1>Your shopping bag</h1>
        <p>Take another look at the pieces you love.</p>
      </div>
      {!cart.length ? (
        <div className="empty-state">
          <div className="empty-icon">♡</div>
          <h2>Your bag is waiting for something lovely.</h2>
          <p>Explore the collection and find a new favourite.</p>
          <Link to="/shop" className="button button-dark">
            Shop the collection ↗
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={`${item._id}-${item.size}`}>
                <img
                  src={item.image || fallbackImage}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage;
                  }}
                />
                <div className="cart-item-info">
                  <p className="product-category">{item.category}</p>
                  <h3>{item.name}</h3>
                  <p>Size: {item.size}</p>
                  <strong>{money(item.price)}</strong>
                  <button
                    className="remove-link"
                    onClick={() => removeItem(item._id, item.size)}
                  >
                    Remove
                  </button>
                </div>
                <div className="quantity-control">
                  <button
                    onClick={() =>
                      updateQuantity(item._id, item.size, item.quantity - 1)
                    }
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(item._id, item.size, item.quantity + 1)
                    }
                    aria-label="Increase quantity"
                  >
                    ＋
                  </button>
                </div>
              </article>
            ))}
          </div>
          <aside className="order-summary">
            <p className="eyebrow">THE TOTAL</p>
            <h2>Order summary</h2>
            <div className="summary-line">
              <span>Subtotal</span>
              <strong>{money(total)}</strong>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="summary-line total-line">
              <span>Total</span>
              <strong>{money(total)}</strong>
            </div>
            <button
              className="button button-dark full-button"
              onClick={onCheckout}
            >
              Continue to checkout ↗
            </button>
            <p className="small-note">
              Secure account required. Payment gateway is not connected in this
              college demo.
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}

function AuthPage({ mode, onAuth }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await api.post(
        `/auth/${isRegister ? "register" : "login"}`,
        form,
      );
      const pending = location.state?.pendingItem;
      onAuth(res.data, pending);
      if (pending) {
        navigate("/cart", {
          replace: true,
          state: { pendingItem: pending, addPending: true },
        });
      } else {
        const requested = location.state?.from;
        const destination =
          res.data.user.role === "admin"
            ? requested || "/admin"
            : requested && requested !== "/admin"
              ? requested
              : "/account";
        navigate(destination, { replace: true });
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to continue. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="auth-page">
      <section className="auth-photo">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=90"
          alt="Women's fashion editorial"
        />
        <div>
          <p className="eyebrow light">YOUR STYLE, YOUR STORY</p>
          <h2>
            Welcome to
            <br />
            <em>STYASHION.</em>
          </h2>
        </div>
      </section>
      <section className="auth-side">
        <form className="form-card auth-form" onSubmit={submit}>
          <p className="eyebrow">
            {isRegister ? "JOIN THE STYASHION COMMUNITY" : "WELCOME BACK"}
          </p>
          <h1>
            {isRegister ? "Create your account" : "Log in to your account"}
          </h1>
          <p className="form-intro">
            {isRegister
              ? "Create an account to save your bag and place orders."
              : "Log in to continue shopping and manage your orders."}
          </p>
          {isRegister && (
            <label>
              Full name
              <input
                name="name"
                value={form.name}
                onChange={update}
                required
                autoComplete="name"
                placeholder="Your full name"
              />
            </label>
          )}
          <label>
            Email address
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={update}
              required
              minLength={isRegister ? 8 : undefined}
              autoComplete={isRegister ? "new-password" : "current-password"}
              placeholder={
                isRegister ? "At least 8 characters" : "Enter your password"
              }
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="button button-dark full-button" disabled={busy}>
            {busy
              ? "Please wait…"
              : isRegister
                ? "Create account ↗"
                : "Log in ↗"}
          </button>
          <p className="auth-switch">
            {isRegister ? "Already have an account? " : "New to STYASHION? "}
            <Link
              to={isRegister ? "/login" : "/register"}
              state={location.state}
            >
              {isRegister ? "Log in" : "Create an account"}
            </Link>
          </p>
          <Link to="/shop" className="back-link">
            Continue browsing
          </Link>
        </form>
      </section>
    </main>
  );
}

function Account({ user, onLogout }) {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const initials = user.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
  useEffect(() => {
    api
      .get("/orders/mine")
      .then((r) => setOrders(r.data))
      .catch((e) =>
        setError(e.response?.data?.message || "Could not load orders."),
      );
  }, []);
  return (
    <main className="page-shell container profile-page">
      <div className="page-title">
        <p className="eyebrow">YOUR STYASHION</p>
        <h1>Hello, {user.name.split(" ")[0]}.</h1>
        <p>Manage your account and keep track of your orders.</p>
      </div>
      <section className="profile-banner" aria-label="Your profile">
        <div className="profile-avatar" aria-hidden="true">{initials}</div>
        <div className="profile-identity">
          <span className="profile-kicker">{user.role === "admin" ? "STORE ADMINISTRATOR" : "STYASHION MEMBER"}</span>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
        <div className="profile-member-mark"><span>✦</span> YOUR STYLE, YOUR STORY</div>
      </section>
      <section className="profile-stats" aria-label="Account summary">
        <article className="profile-stat"><span>ORDERS PLACED</span><strong>{orders.length}</strong><small>Your STYASHION picks</small></article>
        <article className="profile-stat"><span>ORDER TOTAL</span><strong>{money(totalSpent)}</strong><small>Across all your orders</small></article>
        <article className="profile-stat"><span>MEMBER STATUS</span><strong>{user.role === "admin" ? "Admin" : "Member"}</strong><small>Always in good style</small></article>
      </section>
      <section className="account-panel">
        <div className="profile-section-heading"><div><p className="eyebrow">THE THINGS YOU LOVE</p><h2>Your orders</h2></div><Link to="/shop" className="profile-inline-link">Explore the shop <span>→</span></Link></div>
        {error && <p className="notice">{error}</p>}
        {!orders.length && !error && (
          <p className="muted">
            No orders yet. Your first favourite is waiting for you.
          </p>
        )}
        {orders.map((o) => (
          <article className="order-row" key={o._id}>
            <div>
              <strong>Order #{o._id.slice(-7).toUpperCase()}</strong>
              <p>
                {new Date(o.createdAt).toLocaleDateString("en-IN")} ·{" "}
                {o.items.length} item(s)
              </p>
            </div>
            <div>
              <span className="status-pill">{o.status}</span>
              <strong>{money(o.total)}</strong>
            </div>
          </article>
        ))}
        <Link to="/shop" className="button button-dark">
          Keep shopping ↗
        </Link>
      </section>
      <footer className="profile-footer">
        <p>Thanks for being part of STYASHION, {user.name.split(" ")[0]}.</p>
        <button className="profile-logout" onClick={onLogout}>Log out <span>↗</span></button>
      </footer>
    </main>
  );
}

function Checkout({ cart, onOrderPlaced }) {
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await api.post("/orders", {
        shippingAddress: address,
        items: cart.map((i) => ({
          productId: i._id,
          quantity: i.quantity,
          size: i.size,
        })),
      });
      onOrderPlaced();
      navigate("/account", { replace: true });
      alert(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Could not place your order.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="page-shell container">
      <div className="page-title">
        <p className="eyebrow">ONE LAST STEP</p>
        <h1>Delivery details</h1>
        <p>Confirm where you would like your order delivered.</p>
      </div>
      <form className="form-card checkout-form" onSubmit={submit}>
        <label>
          Delivery address
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            rows="4"
            placeholder="House / flat, street, area, city, state and PIN code"
          />
        </label>
        <div className="summary-line total-line">
          <span>Order total</span>
          <strong>
            {money(cart.reduce((sum, i) => sum + i.price * i.quantity, 0))}
          </strong>
        </div>
        {error && <p className="form-error">{error}</p>}
        <button
          className="button button-dark full-button"
          disabled={busy || !cart.length}
        >
          {busy ? "Placing order…" : "Place order ↗"}
        </button>
      </form>
    </main>
  );
}

function AdminDashboard() {
  const blank = {
    name: "",
    description: "",
    price: "",
    category: "Dresses",
    image: "",
    sizes: "S, M, L, XL",
    stock: "10",
    featured: false,
  };
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [tab, setTab] = useState("products");
  async function load() {
    try {
      const [p, o] = await Promise.all([
        api.get("/products"),
        api.get("/orders"),
      ]);
      setProducts(p.data);
      setOrders(o.data);
      setError("");
    } catch (e) {
      setError(e.response?.data?.message || "Could not load admin data.");
    }
  }
  useEffect(() => {
    load();
  }, []);
  function change(e) {
    const { name, value, type, checked } = e.target;
    setForm((old) => ({
      ...old,
      [name]: type === "checkbox" ? checked : value,
    }));
  }
  function startEdit(p) {
    setEditing(p._id);
    setForm({
      name: p.name,
      description: p.description || "",
      price: String(p.price),
      category: p.category,
      image: p.image || "",
      sizes: (p.sizes || []).join(", "),
      stock: String(p.stock),
      featured: !!p.featured,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function save(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      sizes: form.sizes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      if (editing) await api.put(`/products/${editing}`, payload);
      else await api.post("/products", payload);
      setNotice(
        editing ? "Product updated in MongoDB." : "Product added to MongoDB.",
      );
      setForm(blank);
      setEditing(null);
      await load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not save product.");
    }
  }
  async function remove(id) {
    if (!window.confirm("Delete this product permanently?")) return;
    try {
      await api.delete(`/products/${id}`);
      setNotice("Product deleted.");
      await load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not delete product.");
    }
  }
  async function status(id, value) {
    try {
      await api.patch(`/orders/${id}/status`, { status: value });
      setNotice("Order status updated.");
      await load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not update order.");
    }
  }
  async function seed() {
    try {
      const r = await api.post("/products/seed");
      setNotice(r.data.message);
      await load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not load starter products.");
    }
  }
  return (
    <main className="admin-shell container">
      <div className="admin-heading">
        <div>
          <p className="eyebrow">STYASHION STORE MANAGEMENT</p>
          <h1>Admin dashboard</h1>
          <p>Manage the catalogue and customer orders.</p>
        </div>
        <button className="button button-dark" onClick={seed}>
          Load starter catalogue
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
      {notice && <p className="success-message">{notice}</p>}
      <div className="admin-stats">
        <div>
          <span>Products</span>
          <strong>{products.length}</strong>
        </div>
        <div>
          <span>Orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div>
          <span>Order value</span>
          <strong>{money(orders.reduce((s, o) => s + o.total, 0))}</strong>
        </div>
      </div>
      <div className="admin-tabs">
        <button
          className={tab === "products" ? "selected" : ""}
          onClick={() => setTab("products")}
        >
          Products · CRUD
        </button>
        <button
          className={tab === "orders" ? "selected" : ""}
          onClick={() => setTab("orders")}
        >
          Orders
        </button>
      </div>
      {tab === "products" ? (
        <>
          <form className="form-card admin-product-form" onSubmit={save}>
            <div className="admin-form-title">
              <h2>{editing ? "Edit product" : "Add a product"}</h2>
              {editing && (
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setEditing(null);
                    setForm(blank);
                  }}
                >
                  Cancel edit
                </button>
              )}
            </div>
            <div className="admin-form-grid">
              <label>
                Product name
                <input
                  name="name"
                  value={form.name}
                  onChange={change}
                  required
                />
              </label>
              <label>
                Price (₹)
                <input
                  name="price"
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={change}
                  required
                />
              </label>
              <label>
                Category
                <select name="category" value={form.category} onChange={change}>
                  {["Dresses", "Kurtis", "Tops", "Ethnic Wear", "Bottoms"].map(
                    (c) => (
                      <option key={c}>{c}</option>
                    ),
                  )}
                </select>
              </label>
              <label>
                Stock
                <input
                  name="stock"
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={change}
                  required
                />
              </label>
              <label className="wide-field">
                Image URL
                <input
                  name="image"
                  type="url"
                  value={form.image}
                  onChange={change}
                  placeholder="https://..."
                />
              </label>
              <label className="wide-field">
                Description
                <textarea
                  name="description"
                  rows="3"
                  value={form.description}
                  onChange={change}
                />
              </label>
              <label className="wide-field">
                Sizes (comma separated)
                <input
                  name="sizes"
                  value={form.sizes}
                  onChange={change}
                  placeholder="S, M, L, XL"
                />
              </label>
              <label className="checkbox-label">
                <input
                  name="featured"
                  type="checkbox"
                  checked={form.featured}
                  onChange={change}
                />{" "}
                Show on home page
              </label>
            </div>
            <button className="button button-dark">
              {editing ? "Save changes ↗" : "Add product ↗"}
            </button>
          </form>
          <section className="admin-table-wrap">
            <div className="admin-list-heading">
              <h2>Product catalogue</h2>
              <span>{products.length} items</span>
            </div>
            <div className="admin-table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id}>
                      <td>
                        <div className="admin-product-cell">
                          <img
                            src={p.image || fallbackImage}
                            alt=""
                            onError={(e) => {
                              e.currentTarget.src = fallbackImage;
                            }}
                          />
                          <span>{p.name}</span>
                        </div>
                      </td>
                      <td>{p.category}</td>
                      <td>{money(p.price)}</td>
                      <td>{p.stock}</td>
                      <td>
                        <div className="table-actions">
                          <button onClick={() => startEdit(p)}>Edit</button>
                          <button
                            className="delete-action"
                            onClick={() => remove(p._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : (
        <section className="admin-table-wrap">
          <div className="admin-list-heading">
            <h2>Customer orders</h2>
            <span>{orders.length} orders</span>
          </div>
          {!orders.length ? (
            <p className="muted">No orders have been placed yet.</p>
          ) : (
            <div className="admin-table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Update status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id}>
                      <td>
                        #{o._id.slice(-7).toUpperCase()}
                        <small>
                          {new Date(o.createdAt).toLocaleDateString("en-IN")}
                        </small>
                      </td>
                      <td>
                        {o.user?.name || "Customer"}
                        <small>{o.user?.email || ""}</small>
                      </td>
                      <td>{money(o.total)}</td>
                      <td>{o.status}</td>
                      <td>
                        <select
                          value={o.status}
                          onChange={(e) => status(o._id, e.target.value)}
                        >
                          {[
                            "Placed",
                            "Processing",
                            "Shipped",
                            "Delivered",
                            "Cancelled",
                          ].map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("styashion-user") || "null");
    } catch {
      return null;
    }
  });
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("styashion-cart") || "[]");
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("styashion-cart", JSON.stringify(cart));
  }, [cart]);
  const handleAuth = (data, pendingItem) => {
    localStorage.setItem("styashion-user", JSON.stringify(data.user));
    setUser(data.user);
    if (pendingItem?.product)
      setCart((old) => {
        const p = pendingItem.product;
        const size = pendingItem.size || "M";
        const found = old.find((i) => i._id === p._id && i.size === size);
        return found
          ? old.map((i) =>
              i._id === p._id && i.size === size
                ? { ...i, quantity: i.quantity + 1 }
                : i,
            )
          : [...old, { ...p, size, quantity: 1 }];
      });
  };
  const logout = () => {
    localStorage.removeItem("styashion-user");
    setUser(null);
    navigate("/");
  };
  const addToCart = (product, size = "M") => {
    if (!user) {
      navigate("/login", {
        state: { pendingItem: { product, size, returnTo: location.pathname } },
      });
      return;
    }
    setCart((old) => {
      const found = old.find((i) => i._id === product._id && i.size === size);
      return found
        ? old.map((i) =>
            i._id === product._id && i.size === size
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          )
        : [...old, { ...product, size, quantity: 1 }];
    });
    navigate("/cart");
  };
  const updateQuantity = (id, size, quantity) => {
    if (quantity < 1) return;
    setCart((old) =>
      old.map((i) =>
        i._id === id && i.size === size ? { ...i, quantity } : i,
      ),
    );
  };
  const removeItem = (id, size) =>
    setCart((old) => old.filter((i) => !(i._id === id && i.size === size)));
  const checkout = () => {
    if (!user) {
      navigate("/login", { state: { from: "/checkout" } });
      return;
    }
    navigate("/checkout");
  };
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const orderPlaced = () => setCart([]);
  return (
    <div className="app">
      <Navbar cartCount={cartCount} user={user} onLogout={logout} />
      <Routes>
        <Route path="/" element={<Home onBuy={addToCart} />} />
        <Route path="/shop" element={<Shop onBuy={addToCart} />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/product/:id"
          element={<ProductDetails onBuy={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              updateQuantity={updateQuantity}
              removeItem={removeItem}
              onCheckout={checkout}
            />
          }
        />
        <Route
          path="/login"
          element={<AuthPage key="login" mode="login" onAuth={handleAuth} />}
        />
        <Route
          path="/register"
          element={
            <AuthPage key="register" mode="register" onAuth={handleAuth} />
          }
        />
        <Route
          path="/account"
          element={
            user ? <Account user={user} onLogout={logout} /> : <AuthRedirect />
          }
        />
        <Route
          path="/checkout"
          element={
            user ? (
              <Checkout cart={cart} onOrderPlaced={orderPlaced} />
            ) : (
              <AuthRedirect />
            )
          }
        />
        <Route
          path="/admin"
          element={
            user?.role === "admin" ? <AdminDashboard /> : <AuthRedirect admin />
          }
        />
        <Route
          path="*"
          element={
            <main className="page-shell container empty-state">
              <h1>Page not found</h1>
              <Link className="button button-dark" to="/">
                Return home
              </Link>
            </main>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}
function AuthRedirect({ admin = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/login", {
      replace: true,
      state: { from: location.pathname, admin },
    });
  }, [navigate, location.pathname, admin]);
  return (
    <main className="page-shell container">
      <p className="muted">Redirecting to login…</p>
    </main>
  );
}
