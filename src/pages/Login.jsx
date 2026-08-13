import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/login/login_api/", {
        username: username,
        password: password,
      });

      console.log(response.data);

      localStorage.setItem("loggedIn", "true");      
      alert("Login successful!");
      navigate("/home");
    } catch (error) {
      console.log(error.response?.data);

      alert(
        error.response?.data?.message || "Login failed!"
      );
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>🔐 Login</h2>

      <form onSubmit={handleLogin}>
        <label>Username</label>

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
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
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          required
          style={{
            width: "100%",
            padding: "10px",
            margin: "8px 0 20px",
          }}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;