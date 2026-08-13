import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Checkout() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [subtotal, setSubtotal] = useState(0);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [delivery, setDelivery] = useState(40);
  const [finalTotal, setFinalTotal] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const savedCoupon = localStorage.getItem("couponCode") || "";

    const total = cart.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    );

    let discountAmount = 0;

    if (savedCoupon === "FIRST20") {
      discountAmount = total * 0.20;
    } else if (savedCoupon === "FOOD100" && total >= 799) {
      discountAmount = 100;
    }

    // ₹499 or above = Free Delivery
    const deliveryCharge = total >= 499 ? 0 : 40;

    setSubtotal(total);
    setCoupon(savedCoupon);
    setDiscount(discountAmount);
    setDelivery(deliveryCharge);
    setFinalTotal(total - discountAmount + deliveryCharge);
  }, []);

  const placeOrder = async (e) => {
    e.preventDefault();

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      const response = await api.post("/orders/api/create/", {
        items: cart,
      });

      alert(response.data.message || "Order placed successfully!");

      // Clear cart
      localStorage.removeItem("cart");
      localStorage.removeItem("couponCode");

      // Clear form
      setName("");
      setPhone("");
      setAddress("");
      setSubtotal(0);
      setDiscount(0);
      setDelivery(0);
      setFinalTotal(0);
      setCoupon("");

      // Go to success page
      navigate("/order-success");

    } catch (error) {
      console.log("ORDER ERROR:", error);
      console.log("ERROR RESPONSE:", error.response);
      alert("Order failed!");
    }
  };

  return (
    <div
      style={{
        padding: "40px 20px",
        maxWidth: "1000px",
        margin: "auto",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        🧾 Checkout
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
        }}
      >

        {/* ORDER SUMMARY */}
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "25px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3>🛒 Order Summary</h3>

          <p>
            Subtotal:
            <strong> ₹ {subtotal.toFixed(2)}</strong>
          </p>

          {coupon && (
            <>
              <p>
                🎟️ Coupon:
                <strong> {coupon}</strong>
              </p>

              <p style={{ color: "green" }}>
                Discount: - ₹ {discount.toFixed(2)}
              </p>
            </>
          )}

          <p>
            🚚 Delivery:
            <strong>
              {delivery === 0 ? " FREE" : ` ₹ ${delivery.toFixed(2)}`}
            </strong>
          </p>

          <hr />

          <h2>
            Final Total: ₹ {finalTotal.toFixed(2)}
          </h2>
        </div>

        {/* DELIVERY DETAILS */}
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "25px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3>📦 Delivery Details</h3>

          <form onSubmit={placeOrder}>

            <label>Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              style={inputStyle}
            />

            <label>Phone</label>

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              required
              style={inputStyle}
            />

            <label>Address</label>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter delivery address"
              required
              rows="4"
              style={inputStyle}
            />

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "13px",
                marginTop: "10px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "#e63946",
                color: "white",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              ✅ Place Order
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "11px",
  marginTop: "7px",
  marginBottom: "18px",
  border: "1px solid #ccc",
  borderRadius: "7px",
  boxSizing: "border-box",
};

export default Checkout;