import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const savedCoupon = localStorage.getItem("couponCode") || "";

    setCart(savedCart);
    setCoupon(savedCoupon);
  }, []);

  // Increase quantity
  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // Remove item
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // Subtotal
  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * item.quantity,
    0
  );

  // Discount
  let discount = 0;

  if (coupon === "FIRST20") {
    discount = subtotal * 0.20;
  } else if (coupon === "FOOD100" && subtotal >= 799) {
    discount = 100;
  }

  // Delivery
  const freeDelivery =
    coupon === "FREEDEL" && subtotal >= 499;

  const deliveryCharge = freeDelivery
    ? 0
    : subtotal >= 499
    ? 0
    : 40;

  // Final total
  const finalTotal =
    subtotal - discount + deliveryCharge;

  // Remove coupon
  const removeCoupon = () => {
    localStorage.removeItem("couponCode");
    setCoupon("");
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>

          <Link to="/menu">
            <button>🍽️ Browse Menu</button>
          </Link>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "20px",
              }}
            >
              <img
                src={`http://127.0.0.1:8000${item.image}`}
                alt={item.name}
                width="150"
                style={{ borderRadius: "10px" }}
              />

              <h3>{item.name}</h3>

              <p>Price: ₹ {item.price}</p>

              {/* Quantity */}
              <button
                onClick={() =>
                  decreaseQuantity(item.id)
                }
              >
                −
              </button>

              <span
                style={{
                  margin: "0 15px",
                  fontWeight: "bold",
                }}
              >
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  increaseQuantity(item.id)
                }
              >
                +
              </button>

              <br />
              <br />

              <button
                onClick={() =>
                  removeItem(item.id)
                }
              >
                🗑️ Remove
              </button>
            </div>
          ))}

          <hr />

          {/* Subtotal */}
          <h3>
            Subtotal: ₹ {subtotal.toFixed(2)}
          </h3>

          {/* Coupon */}
          {coupon && (
            <div
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "15px",
              }}
            >
              <p>
                🎟️ Coupon Applied:{" "}
                <b>{coupon}</b>
              </p>

              {discount > 0 ? (
                <p>
                  Discount: - ₹{" "}
                  {discount.toFixed(2)}
                </p>
              ) : coupon === "FREEDEL" ? (
                <p>
                  🎉 Free delivery offer selected.
                </p>
              ) : (
                <p>
                  This coupon is not applicable
                  to this order.
                </p>
              )}

              <button onClick={removeCoupon}>
                Remove Coupon
              </button>
            </div>
          )}

          {/* Delivery */}
          <p>
            🚚 Delivery: ₹{" "}
            {deliveryCharge.toFixed(2)}
          </p>

          {freeDelivery && (
            <p
              style={{
                color: "green",
                fontWeight: "bold",
              }}
            >
              🎉 Free Delivery Applied!
            </p>
          )}

          {subtotal < 499 && !freeDelivery && (
            <p>
              Add ₹{" "}
              {(499 - subtotal).toFixed(2)} more
              to get free delivery.
            </p>
          )}

          <hr />

          {/* Final Total */}
          <h2>
            Final Total: ₹{" "}
            {finalTotal.toFixed(2)}
          </h2>

          {/* Checkout */}
          <Link to="/checkout">
            <button
              style={{
                padding: "12px 25px",
                fontSize: "16px",
                marginTop: "10px",
              }}
            >
              💳 Checkout
            </button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;