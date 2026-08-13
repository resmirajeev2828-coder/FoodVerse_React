import { useEffect, useState } from "react";
import api from "../services/api";

function Menu() {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    fetchMenu();
  }, []);

  const addToCart = (item) => {
    const oldCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = oldCart.find(
      (cartItem) => cartItem.id === item.id
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      oldCart.push({
        ...item,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(oldCart));

    console.log("Cart saved:", oldCart);
    alert(item.name + " added to cart!");
  };

  const fetchMenu = async () => {
    try {
      const response = await api.get("/menu/api/");
      setMenus(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "1200px",
        margin: "auto",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
        🍽️ Food Menu
      </h2>

      <p
        style={{
          textAlign: "center",
          color: "#666",
          marginBottom: "35px",
        }}
      >
        Choose your favourite food
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "25px",
        }}
      >
        {menus.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "14px",
              overflow: "hidden",
              backgroundColor: "#fff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <img
              src={`http://127.0.0.1:8000${item.image}`}
              alt={item.name}
              style={{
                width: "100%",
                height: "190px",
                objectFit: "cover",
                display: "block",
              }}
            />

            <div style={{ padding: "18px" }}>
              <h3 style={{ marginBottom: "8px" }}>
                {item.name}
              </h3>

              <p
                style={{
                  color: "#666",
                  minHeight: "45px",
                }}
              >
                {item.description}
              </p>

              <h3 style={{ margin: "12px 0" }}>
                ₹ {item.price}
              </h3>

              <button
                onClick={() => addToCart(item)}
                style={{
                  width: "100%",
                  padding: "11px",
                  border: "none",
                  borderRadius: "7px",
                  backgroundColor: "#e63946",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                🛒 Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;