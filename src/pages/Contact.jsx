function Contact() {
  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
      <h2>📞 Contact Us</h2>

      <p>Have a question? We'd love to hear from you!</p>

      <hr />

      <h3>📍 Address</h3>
      <p>Trivandrum, Kerala</p>

      <h3>📞 Phone</h3>
      <p>+91 9876543210</p>

      <h3>📧 Email</h3>
      <p>support@foodverse.com</p>

      <h3>🕒 Working Hours</h3>
      <p>9:00 AM - 10:00 PM</p>

      <hr />

      <h3>Send us a Message</h3>

      <form>
        <label>Name</label>
        <br />
        <input
          type="text"
          placeholder="Enter your name"
          required
          style={{ width: "100%", padding: "10px", margin: "8px 0 15px" }}
        />

        <label>Email</label>
        <br />
        <input
          type="email"
          placeholder="Enter your email"
          required
          style={{ width: "100%", padding: "10px", margin: "8px 0 15px" }}
        />

        <label>Message</label>
        <br />
        <textarea
          placeholder="Enter your message"
          rows="5"
          required
          style={{ width: "100%", padding: "10px", margin: "8px 0 15px" }}
        />

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;