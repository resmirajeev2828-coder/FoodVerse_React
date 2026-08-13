import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function RestaurantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    fetchRestaurant();
  }, [id]);

  const fetchRestaurant = async () => {
    try {
      const response = await api.get(`/restaurants/api/${id}/`);
      console.log("RESTAURANT:", response.data);
      setRestaurant(response.data);
    } catch (error) {
      console.log("RESTAURANT ERROR:", error);
    }
  };

  if (!restaurant) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <button
        onClick={() => navigate("/restaurants")}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        ← Back to Restaurants
      </button>

      <h1>🍽️ {restaurant.name}</h1>

      <img
        src={`http://127.0.0.1:8000${restaurant.image}`}
        alt={restaurant.name}
        width="400"
        style={{
          maxWidth: "100%",
          borderRadius: "15px",
          margin: "20px 0",
        }}
      />

      <h3>📍 {restaurant.address}</h3>

      <p style={{ fontSize: "18px" }}>
        ⭐ {restaurant.rating}
      </p>

      <button
        onClick={() => navigate("/menu")}
        style={{
          padding: "12px 25px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        🍔 View Menu
      </button>
    </div>
  );
}

export default RestaurantDetails;