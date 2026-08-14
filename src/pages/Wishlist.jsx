import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";
import "./Wishlist.css";

function Wishlist() {
  const { items } = useWishlist();

  return (
    <main className="wishlist-page">
      <p className="breadcrumb">
        <Link to="/">Back</Link> / Wishlist
      </p>
      <h1 className="wishlist-title">My Wishlist</h1>

      {items.length === 0 ? (
        <div className="wishlist-empty">
          <p>Your wishlist is empty.</p>
          <Link to="/" className="continue-shopping-btn">Continue Shopping</Link>
        </div>
      ) : (
        <div className="product-grid wishlist-grid">
          {items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </main>
  );
}

export default Wishlist;
