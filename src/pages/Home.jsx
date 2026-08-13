import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>

      <h1>🍴 Welcome to FoodVerse</h1>

      <p style={{ fontSize: "18px" }}>
        Delicious food, delivered to your doorstep ❤️
      </p>

      <br />

      <Link to="/restaurants">
        <button style={{ padding: "12px 25px" }}>
          Explore Restaurants
        </button>
      </Link>

      <br />
      <br />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "25px",
            width: "220px",
          }}
        >
          <h3>🍕 Restaurants</h3>
          <p>Explore restaurants and discover delicious food.</p>

          <Link to="/restaurants">
            <button>View Restaurants</button>
          </Link>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "25px",
            width: "220px",
          }}
        >
          <h3>🎁 Offers</h3>
          <p>Grab exciting offers and save on your orders.</p>

          <Link to="/offers">
            <button>View Offers</button>
          </Link>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "25px",
            width: "220px",
          }}
        >
          <h3>🛒 Cart</h3>
          <p>Check your selected food and place your order.</p>

          <Link to="/cart">
            <button>View Cart</button>
          </Link>
        </div>
      </div>

    </div>
  );
}

export default Home;
