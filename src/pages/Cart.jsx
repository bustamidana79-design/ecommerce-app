import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { getSimulatedDiscount } from "../utils/pricing";
import "./Cart.css";

function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  const originalTotal = items.reduce((sum, item) => {
    const { onSale, originalPrice } = getSimulatedDiscount(item);
    return sum + (onSale ? originalPrice : item.price) * item.quantity;
  }, 0);

  const hasSavings = originalTotal > totalPrice;

  if (items.length === 0) {
    return (
      <main className="cart-page">
        <p className="breadcrumb">
          <Link to="/">Back</Link> / Shopping Cart
        </p>
        <p className="status-text">Your cart is empty.</p>
        <Link to="/" className="continue-shopping-btn">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <p className="breadcrumb">
        <Link to="/">Back</Link> / Shopping Cart
      </p>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <button className="remove-btn" type="button" aria-label={`Remove ${item.title} from cart`} onClick={() => removeFromCart(item.id)}>
                <X size={16} />
              </button>

              <img src={item.image} alt={item.title} className="cart-item-image" />

              <div className="cart-item-info">
                <p className="cart-item-title">{item.title}</p>

                <div className="cart-item-quantity">
                  <button type="button" aria-label={`Decrease ${item.title} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button type="button" aria-label={`Increase ${item.title} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>

              <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>

        <aside className="cart-summary-box">
          <h2>Subtotal ({items.reduce((n, i) => n + i.quantity, 0)} items)</h2>

          {hasSavings && <p className="summary-original">${originalTotal.toFixed(2)}</p>}
          <p className="summary-total">${totalPrice.toFixed(2)}</p>

          <button className="checkout-btn" type="button">Proceed to Checkout</button>
        </aside>
      </div>
    </main>
  );
}

export default Cart;
