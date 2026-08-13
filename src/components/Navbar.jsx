import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "15px 30px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #ddd",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      {/* Logo */}
      <Link
        to="/home"
        style={{
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold",
          color: "#e63946",
        }}
      >
        🍴 FoodVerse
      </Link>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "22px",
        }}
      >
        <Link to="/home" style={linkStyle}>
          Home
        </Link>

        <Link to="/restaurants" style={linkStyle}>
          Restaurants
        </Link>

        <Link to="/offers" style={linkStyle}>
          Offers
        </Link>

        <Link to="/orders" style={linkStyle}>
          My Orders
        </Link>

        <Link to="/cart" style={linkStyle}>
          🛒 Cart
        </Link>

        <Link to="/contact" style={linkStyle}>
          Contact
        </Link>

        {loggedIn ? (
          <button
            onClick={handleLogout}
            style={{
              padding: "8px 16px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              backgroundColor: "#e63946",
              color: "white",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>
              Login
            </Link>

            <Link to="/register" style={linkStyle}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#333",
  fontWeight: "500",
};

export default Navbar;