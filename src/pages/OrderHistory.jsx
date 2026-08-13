import { useEffect, useState } from "react";
import api from "../services/api";

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders/api/history/");

        console.log("ORDER STATUS:", response.status);
        console.log("ORDER DATA:", response.data);

        setOrders(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.log("ORDER HISTORY ERROR:", error);
        console.log("ERROR RESPONSE:", error.response);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        🛍️ My Orders
      </h2>

      {orders.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No orders found.
        </p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "20px",
              marginBottom: "20px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
            }}
          >
            <h3>{order.menu}</h3>

            <p>
              <strong>Quantity:</strong>{" "}
              {order.quantity}
            </p>

            <p>
              <strong>Price:</strong>{" "}
              ₹{Number(order.price).toFixed(2)}
            </p>

            <p>
              <strong>Total:</strong>{" "}
              ₹{Number(order.total).toFixed(2)}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color: "green",
                  fontWeight: "bold",
                }}
              >
                Order Placed ✓
              </span>
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default OrderHistory;