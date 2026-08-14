import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import StarRating from "./StarRating";
import "./TopRatedProducts.css";

function TopRatedProducts({ products }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const topThree = [...products]
    .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    .slice(0, 3);

  function handleAddToCart(event, product) {
    event.preventDefault();
    addToCart(product);
  }

  return (
    <section className="top-rated">
      <h2 className="section-title">Top Rate Products</h2>

      <div className="top-rated-box">
        {topThree.map((product) => (
          <article className="top-rated-item" key={product.id}>
            <Link to={`/product/${product.id}`} className="top-rated-product-link">
              <div className="top-rated-image-wrap">
                <img src={product.image} alt={product.title} />
              </div>

              <h3 className="top-rated-title">{product.title}</h3>
              <StarRating rate={product.rating?.rate || 0} />
              <p className="top-rated-price">${product.price.toFixed(2)}</p>
            </Link>

            <div className="top-rated-actions">
              <button
                className={isWishlisted(product.id) ? "wishlist-btn-inline active" : "wishlist-btn-inline"}
                type="button"
                aria-label={`${isWishlisted(product.id) ? "Remove" : "Add"} ${product.title} ${isWishlisted(product.id) ? "from" : "to"} wishlist`}
                aria-pressed={isWishlisted(product.id)}
                onClick={() => toggleWishlist(product)}
              >
                <Heart size={16} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
              </button>
              <button
                className="add-to-cart-btn"
                onClick={(event) => handleAddToCart(event, product)}
              >
                Add To Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TopRatedProducts;
