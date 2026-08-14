import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getSimulatedDiscount } from "../utils/pricing";
import StarRating from "./StarRating";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { onSale, originalPrice, percentOff } = getSimulatedDiscount(product);
  const wishlisted = isWishlisted(product.id);

  function handleAddToCart(event) {
    event.preventDefault();
    addToCart(product);
  }

  return (
    <article className="product-card">
      {onSale && <span className="sale-badge">-{percentOff}%</span>}

      <button
        className={wishlisted ? "wishlist-btn active" : "wishlist-btn"}
        type="button"
        aria-label={`${wishlisted ? "Remove" : "Add"} ${product.title} ${wishlisted ? "from" : "to"} wishlist`}
        aria-pressed={wishlisted}
        onClick={() => toggleWishlist(product)}
      >
        <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
      </button>

      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-image-wrap">
          <img src={product.image} alt={product.title} className="product-image" />
        </div>

        <h3 className="product-title">{product.title}</h3>

        <StarRating rate={product.rating?.rate || 0} />

        <div className="product-price-row">
          {onSale && <span className="price-original">${originalPrice.toFixed(2)}</span>}
          <span className={onSale ? "price-current sale" : "price-current"}>
            ${product.price.toFixed(2)}
          </span>
        </div>
      </Link>

      <button className="add-to-cart-btn" type="button" onClick={handleAddToCart}>
        Add To Cart
      </button>
    </article>
  );
}

export default ProductCard;
