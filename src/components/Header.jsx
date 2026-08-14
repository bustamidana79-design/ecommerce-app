import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Search, User, Heart, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./Header.css";

function Header() {
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");

  useEffect(() => {
    setSearchTerm(searchParams.get("search") || "");
  }, [searchParams]);

  function handleSearchSubmit(event) {
    event.preventDefault();

    const trimmed = searchTerm.trim();
    navigate(trimmed ? `/?search=${encodeURIComponent(trimmed)}` : "/");
  }

  return (
    <header className="header">
      <Link to="/" className="logo">
        <span className="logo-pro">Pro</span>
        <span className="logo-shop">Shop</span>
      </Link>

      <form className="search-bar" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="search products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <button type="submit">
          <Search size={16} />
          <span>Search</span>
        </button>
      </form>

      <div className="header-icons">
        <div className="header-icon-item">
          <User size={20} />
          <span>Login / Sign-up</span>
        </div>

        <Link to="/wishlist" className="header-icon-item cart-icon-item">
          <Heart size={20} />
          {wishlistItems.length > 0 && <span className="cart-badge">{wishlistItems.length}</span>}
          <span>Wishlist</span>
        </Link>

        <Link to="/cart" className="header-icon-item cart-icon-item">
          <ShoppingCart size={20} />
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          <span>Cart</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
