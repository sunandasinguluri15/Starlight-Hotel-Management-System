
import { useEffect, useState } from "react";
import { CalendarDays, MapPin, ArrowLeft, Hotel } from "lucide-react";
import { bookingAPI, propertyAPI } from "./services/api";

function MyBookings({ onBack }) {
  const [bookings, setBookings] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBookings() {
      try {
        const userId = localStorage.getItem("starlightUserId");

        if (!userId) {
          setError("Please log in to view your bookings.");
          return;
        }

        const [bookingResponse, propertyResponse] = await Promise.all([
          bookingAPI.getBookings(),
          propertyAPI.getProperties(),
        ]);

        const allBookings = Array.isArray(bookingResponse.data)
          ? bookingResponse.data
          : [];

        const userBookings = allBookings.filter(
          (booking) => Number(booking.userId) === Number(userId)
        );

        setBookings(userBookings);

        setProperties(
          Array.isArray(propertyResponse.data)
            ? propertyResponse.data
            : []
        );

      } catch (err) {
        console.error("My Bookings error:", err);
        setError("Unable to load your bookings. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadBookings();
  }, []);

  function getProperty(propertyId) {
    return properties.find(
      (property) => Number(property.id) === Number(propertyId)
    );
  }

  return (
    <main
      style={{
        maxWidth: "1150px",
        margin: "0 auto",
        padding: "45px 25px 70px",
        minHeight: "65vh",
      }}
    >
      <button
        type="button"
        onClick={onBack}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 16px",
          background: "white",
          border: "1px solid #ddd",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "30px",
        }}
      >
        <ArrowLeft size={17} />
        Back to home
      </button>

      <p className="booking-eyebrow">STARLIGHT RESERVATIONS</p>

      <h1 style={{ color: "#263b31", marginBottom: "10px" }}>
        My Bookings
      </h1>

      <p style={{ color: "#777", marginBottom: "30px" }}>
        View your hotel reservations and booking details.
      </p>

      {loading ? (
        <p>Loading your bookings...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : bookings.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "55px 20px",
            background: "#f8f8f5",
            borderRadius: "12px",
          }}
        >
          <Hotel size={40} color="#9b8055" />

          <h2>No bookings yet</h2>

          <p>Your reservations will appear here after booking.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "20px" }}>
          {bookings.map((booking) => {
            const property = getProperty(booking.propertyId);

            return (
              <article
                key={booking.id}
                style={{
                  background: "#fff",
                  border: "1px solid #e7e7e2",
                  borderRadius: "12px",
                  padding: "24px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "12px",
                  }}
                >
                  <div>
                    <p style={{ color: "#9b8055", fontSize: "13px" }}>
                      BOOKING ID: {booking.id}
                    </p>

                    <h2 style={{ color: "#263b31", margin: "8px 0" }}>
                      {property?.propertyName || `Property #${booking.propertyId}`}
                    </h2>

                    <p style={{ color: "#777" }}>
                      <MapPin size={15} style={{ verticalAlign: "middle" }} />{" "}
                      {property?.location || "Location unavailable"}
                    </p>
                  </div>

                  <span
                    style={{
                      alignSelf: "flex-start",
                      padding: "7px 13px",
                      borderRadius: "20px",
                      background:
                        booking.bookingStatus === "CONFIRMED"
                          ? "#dcfce7"
                          : booking.bookingStatus === "CANCELLED"
                          ? "#fee2e2"
                          : "#fff3d9",
                      color:
                        booking.bookingStatus === "CONFIRMED"
                          ? "#166534"
                          : booking.bookingStatus === "CANCELLED"
                          ? "#991b1b"
                          : "#8a641e",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}
                  >
                    {booking.bookingStatus}
                  </span>
                </div>

                <hr
                  style={{
                    border: "none",
                    borderTop: "1px solid #eee",
                    margin: "20px 0",
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "30px",
                  }}
                >
                  <div>
                    <p style={{ color: "#888", fontSize: "13px" }}>
                      <CalendarDays size={14} /> Check-in
                    </p>
                    <strong>{booking.checkInDate}</strong>
                  </div>

                  <div>
                    <p style={{ color: "#888", fontSize: "13px" }}>
                      <CalendarDays size={14} /> Check-out
                    </p>
                    <strong>{booking.checkOutDate}</strong>
                  </div>

                  <div>
                    <p style={{ color: "#888", fontSize: "13px" }}>
                      Room ID
                    </p>
                    <strong>{booking.roomId ?? "Not assigned"}</strong>
                  </div>

                  <div>
                    <p style={{ color: "#888", fontSize: "13px" }}>
                      Total amount
                    </p>
                    <strong style={{ color: "#9b8055", fontSize: "18px" }}>
                      ₹{Number(booking.totalPrice).toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default MyBookings;
