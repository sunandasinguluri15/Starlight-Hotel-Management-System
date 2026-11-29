
import { useState } from "react";
import { CreditCard, Smartphone, ArrowLeft, ShieldCheck } from "lucide-react";
import { paymentAPI } from "./services/api";

function Payment({ booking, onBack, onPaymentSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handlePayment(event) {
    event.preventDefault();
    setError("");

    const userId = localStorage.getItem("starlightUserId");

    if (!userId || !booking?.id) {
      setError("Booking or customer information is missing. Please try again.");
      return;
    }

    try {
      setLoading(true);

      const paymentData = {
        bookingId: Number(booking.id),
        userId: Number(userId),
        amount: Number(booking.totalPrice),
        paymentMethod,
        paymentStatus: "SUCCESS",
        transactionId: "STL" + Date.now(),
      };

      const response = await paymentAPI.createPayment(paymentData);

      onPaymentSuccess(response.data);
    } catch (err) {
      console.error("Payment error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Payment could not be processed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <button type="button" onClick={onBack} style={styles.back}>
          <ArrowLeft size={17} /> Back
        </button>

        <p style={styles.eyebrow}>STARLIGHT SECURE CHECKOUT</p>
        <h1 style={styles.heading}>Complete your payment</h1>
        <p style={styles.subtitle}>
          Review your booking and select a payment method.
        </p>

        <div style={styles.summary}>
          <h3>Booking summary</h3>

          <div style={styles.row}>
            <span>Booking ID</span>
            <strong>#{booking.id}</strong>
          </div>

          <div style={styles.row}>
            <span>Hotel</span>
            <strong>{booking.propertyName || "Your hotel"}</strong>
          </div>

          <div style={styles.row}>
            <span>Amount</span>
            <strong>
              ₹{Number(booking.totalPrice).toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        <form onSubmit={handlePayment}>
          <h3 style={styles.methodHeading}>Choose payment method</h3>

          <label style={styles.option}>
            <input
              type="radio"
              name="paymentMethod"
              value="UPI"
              checked={paymentMethod === "UPI"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <Smartphone size={20} />
            UPI
          </label>

          <label style={styles.option}>
            <input
              type="radio"
              name="paymentMethod"
              value="CARD"
              checked={paymentMethod === "CARD"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <CreditCard size={20} />
            Credit / Debit Card
          </label>

          <label style={styles.option}>
            <input
              type="radio"
              name="paymentMethod"
              value="NET_BANKING"
              checked={paymentMethod === "NET_BANKING"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <CreditCard size={20} />
            Net Banking
          </label>

          {error && <p style={styles.error}>{error}</p>}

          <button
            type="submit"
            disabled={loading}
            style={styles.payButton}
          >
            {loading
              ? "Processing..."
              : `Pay ₹${Number(booking.totalPrice).toLocaleString("en-IN")}`}
          </button>
        </form>

        <p style={styles.note}>
          <ShieldCheck size={16} />
          Demonstration payment only. No real money will be charged.
        </p>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "70vh",
    background: "#f8f8f5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
  },
  card: {
    width: "100%",
    maxWidth: "500px",
    background: "#fff",
    padding: "32px",
    borderRadius: "14px",
    boxShadow: "0 5px 25px rgba(0,0,0,0.07)",
  },
  back: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    border: "none",
    background: "none",
    cursor: "pointer",
    marginBottom: "25px",
  },
  eyebrow: {
    color: "#9b8055",
    fontSize: "13px",
    fontWeight: "600",
  },
  heading: {
    color: "#263b31",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#777",
    marginBottom: "25px",
  },
  summary: {
    background: "#f8f8f5",
    padding: "18px",
    borderRadius: "9px",
    marginBottom: "25px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    marginTop: "13px",
    color: "#555",
  },
  methodHeading: {
    color: "#263b31",
    marginBottom: "15px",
  },
  option: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "14px",
    marginBottom: "12px",
    cursor: "pointer",
    color: "#263b31",
  },
  error: {
    color: "red",
    fontSize: "14px",
  },
  payButton: {
    width: "100%",
    padding: "14px",
    marginTop: "12px",
    background: "#263b31",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "600",
  },
  note: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    color: "#777",
    fontSize: "12px",
    marginTop: "20px",
  },
};

export default Payment;
