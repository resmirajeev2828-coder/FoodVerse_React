import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await api.get("/restaurants/api/");
      console.log(response.data);
      setRestaurants(response.data);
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
        🍽️ Restaurants
      </h2>

      <p
        style={{
          textAlign: "center",
          color: "#666",
          marginBottom: "35px",
        }}
      >
        Discover delicious food from the best restaurants
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "25px",
        }}
      >
        {restaurants.map((restaurant) => (
          <div
            key={restaurant.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "14px",
              overflow: "hidden",
              backgroundColor: "#fff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <Link to={`/restaurant/${restaurant.id}`}>
              <img
                src={`http://127.0.0.1:8000${restaurant.image}`}
                alt={restaurant.name}
                style={{
                  width: "100%",
                  height: "190px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </Link>

            <div style={{ padding: "18px" }}>
              <h3 style={{ marginBottom: "8px" }}>
                {restaurant.name}
              </h3>

              <p style={{ color: "#666", margin: "6px 0" }}>
                📍 {restaurant.address}
              </p>

              <p style={{ margin: "8px 0" }}>
                ⭐ {restaurant.rating}
              </p>

              <Link to={`/restaurant/${restaurant.id}`}>
                <button
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginTop: "10px",
                    border: "none",
                    borderRadius: "7px",
                    backgroundColor: "#e63946",
                    color: "white",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  View Menu
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Restaurants;