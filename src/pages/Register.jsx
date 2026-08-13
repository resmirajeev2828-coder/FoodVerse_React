import { useState } from "react";
import api from "../services/api";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/login/register_api/", {
        username: username,
        email: email,
        password: password,
      });

      console.log(response.data);

      alert("Registration successful!");

      setUsername("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log(error.response?.data);

      alert(
        error.response?.data?.message || "Registration failed!"
      );
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>📝 Register</h2>

      <form onSubmit={handleRegister}>
        <label>Username</label>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            margin: "8px 0 20px",
          }}
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            margin: "8px 0 20px",
          }}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            margin: "8px 0 20px",
          }}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;