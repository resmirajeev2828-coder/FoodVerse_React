import { useNavigate } from "react-router-dom";

function Offers() {
  const navigate = useNavigate();

  const offers = [
    {
      id: 1,
      title: "20% OFF",
      description: "Get 20% discount on your first order.",
      code: "FIRST20",
    },
    {
      id: 2,
      title: "₹100 OFF",
      description: "Get ₹100 off on orders above ₹799.",
      code: "FOOD100",
    },
    {
      id: 3,
      title: "FREE DELIVERY",
      description: "Free delivery on orders above ₹499.",
      code: "FREEDEL",
    },
  ];

  const useOffer = (code) => {
    localStorage.setItem("couponCode", code);
    alert(`Coupon ${code} selected!`);
    navigate("/cart");
  };

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px" }}>
      <h2>🎁 Special Offers</h2>

      <p>Choose an offer and apply it to your order.</p>

      <hr />

      {offers.map((offer) => (
        <div
          key={offer.id}
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>{offer.title}</h3>

          <p>{offer.description}</p>

          <p>
            <b>Coupon Code: {offer.code}</b>
          </p>

          <button onClick={() => useOffer(offer.code)}>
            Use Offer
          </button>
        </div>
      ))}
    </div>
  );
}

export default Offers;