import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link to="/" className="brand footer-brand">
          <img src="/styashion-logo.svg" alt="STYASHION" />
        </Link>
        <p>Made for the way you want to feel.</p>
        <span>© {new Date().getFullYear()} STYASHION</span>
      </div>
    </footer>
  );
}
