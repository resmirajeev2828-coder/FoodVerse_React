import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <h1>🎉 Order Placed Successfully!</h1>

      <p style={{ fontSize: "18px", marginTop: "15px" }}>
        Thank you for ordering from FoodVerse! 🍔
      </p>

      <p>Your order has been placed successfully.</p>

      <div style={{ marginTop: "30px" }}>
        <Link to="/orders">
          <button style={{ marginRight: "10px", padding: "10px 20px" }}>
            🛍️ View My Orders
          </button>
        </Link>

        <Link to="/restaurants">
          <button style={{ padding: "10px 20px" }}>
            🍽️ Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
