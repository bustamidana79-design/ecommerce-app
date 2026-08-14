import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { fetchProductById } from "../api/store";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [status, setStatus] = useState("loading");
  const [product, setProduct] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setStatus("loading");
    setAdded(false);

    fetchProductById(id)
      .then((data) => {
        setProduct(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [id]);

  function handleAddToCart() {
    addToCart(product);
    setAdded(true);
  }

  const wishlisted = product ? isWishlisted(product.id) : false;

  if (status === "loading") {
    return <p className="status-text">Loading product...</p>;
  }

  if (status === "error") {
    return <p className="status-text">Could not load this product.</p>;
  }

  return (
    <main className="product-details">
      <Link to="/" className="back-link">
        &larr; Back to products
      </Link>

      <div className="details-layout">
        <div className="details-image-wrap">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p className="details-category">{product.category}</p>
          <h1 className="details-title">{product.title}</h1>

          <div className="details-rating">
            <Star size={16} fill="#f59e0b" color="#f59e0b" />
            <span>
              {product.rating?.rate} ({product.rating?.count} reviews)
            </span>
          </div>

          <p className="details-price">${product.price.toFixed(2)}</p>
          <p className="details-description">{product.description}</p>

          <div className="details-actions">
          <button className="add-to-cart-btn-large" type="button" onClick={handleAddToCart}>
            {added ? "Added to Cart ✓" : "Add to Cart"}
          </button>
            <button
              className={wishlisted ? "details-wishlist-btn active" : "details-wishlist-btn"}
              type="button"
              aria-label={`${wishlisted ? "Remove" : "Add"} ${product.title} ${wishlisted ? "from" : "to"} wishlist`}
              aria-pressed={wishlisted}
              onClick={() => toggleWishlist(product)}
            >
              <Heart size={20} fill={wishlisted ? "currentColor" : "none"} />
              {wishlisted ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
