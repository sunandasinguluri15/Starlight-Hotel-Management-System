
import { useState } from "react";
import { Mail, Lock, ArrowLeft } from "lucide-react";
import { authAPI } from "./services/api";

function Login({ onBack, onSignup, onLoginSuccess }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await authAPI.login({
  email: formData.email.trim(),
  password: formData.password,
});

      const { token, id, email, role } = response.data;

      if (!token || id === undefined || id === null) {
        throw new Error("Login response is missing user details.");
      }

      localStorage.setItem("starlightToken", token);
      localStorage.setItem("starlightUserId", String(id));
      localStorage.setItem("starlightEmail", email);
      localStorage.setItem("starlightRole", role);

      onLoginSuccess(email);

    } catch (err) {
      console.error("Login error:", err);

      const message = err.response?.data?.message;

      setError(
        typeof message === "string"
          ? message
          : err.message || "Login failed. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={mainStyle}>
      <div style={cardStyle}>
        <button type="button" onClick={onBack} style={backStyle}>
          <ArrowLeft size={17} />
          Back
        </button>

        <p style={eyebrowStyle}>WELCOME BACK</p>

        <h1 style={{ color: "#263b31", marginBottom: "10px" }}>
          Log In
        </h1>

        <p style={{ color: "#777", marginBottom: "25px" }}>
          Log in to manage your Starlight reservations.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <div style={fieldStyle}>
            <Mail size={18} />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <label>Password</label>

          <div style={fieldStyle}>
            <Lock size={18} />

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {error && (
            <p style={{ color: "red", marginTop: "15px" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="signup-button"
            style={{
              width: "100%",
              marginTop: "22px",
              padding: "13px",
              cursor: "pointer",
            }}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "22px", color: "#777" }}>
          Don't have an account?{" "}
          <button type="button" onClick={onSignup} style={linkStyle}>
            Sign Up
          </button>
        </p>
      </div>
    </main>
  );
}

const mainStyle = {
  minHeight: "70vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "45px 20px",
  background: "#f8f8f5",
};

const cardStyle = {
  width: "100%",
  maxWidth: "460px",
  background: "white",
  padding: "35px",
  borderRadius: "14px",
  boxShadow: "0 5px 25px rgba(0,0,0,0.07)",
};

const backStyle = {
  border: "none",
  background: "none",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "7px",
  marginBottom: "25px",
};

const eyebrowStyle = {
  color: "#9b8055",
  fontSize: "13px",
  fontWeight: "600",
};

const fieldStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  border: "1px solid #ddd",
  borderRadius: "7px",
  padding: "11px",
  marginTop: "7px",
  marginBottom: "18px",
  color: "#9b8055",
};

const inputStyle = {
  border: "none",
  outline: "none",
  width: "100%",
  fontSize: "14px",
};

const linkStyle = {
  border: "none",
  background: "none",
  color: "#9b8055",
  fontWeight: "600",
  cursor: "pointer",
};

export default Login;
