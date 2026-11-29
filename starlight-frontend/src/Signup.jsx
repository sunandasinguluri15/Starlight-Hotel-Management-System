
import { useState } from "react";
import { Mail, Lock, ArrowLeft } from "lucide-react";
import { authAPI } from "./services/api";

function Signup({ onBack, onLogin }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response = await authAPI.register(formData);

      setSuccess(
        response.data?.message ||
        "Registration successful! You can now log in."
      );
    } catch (err) {
      console.error("Registration error:", err);

      const message = err.response?.data?.message;

      setError(
        typeof message === "string"
          ? message
          : "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "45px 20px",
        background: "#f8f8f5",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "white",
          padding: "35px",
          borderRadius: "14px",
          boxShadow: "0 5px 25px rgba(0,0,0,0.07)",
        }}
      >
        <button
          type="button"
          onClick={onBack}
          style={{
            border: "none",
            background: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "7px",
            marginBottom: "25px",
          }}
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <p
          style={{
            color: "#9b8055",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          JOIN STARLIGHT
        </p>

        <h1 style={{ color: "#263b31", marginBottom: "10px" }}>
          Create your account
        </h1>

        <p style={{ color: "#777", marginBottom: "25px" }}>
          Sign up to manage your hotel reservations.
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
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              style={inputStyle}
            />
          </div>

          {error && (
            <p style={{ color: "red", marginTop: "15px" }}>
              {error}
            </p>
          )}

          {success && (
            <p style={{ color: "green", marginTop: "15px" }}>
              {success}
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
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "22px",
            color: "#777",
          }}
        >
          Already have an account?{" "}
          <button
            type="button"
            onClick={onLogin}
            style={{
              border: "none",
              background: "none",
              color: "#9b8055",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Log In
          </button>
        </p>
      </div>
    </main>
  );
}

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

export default Signup;
