
import { useState, useEffect } from "react";

import {
  Search,
  MapPin,
  CalendarDays,
  Users,
  Star,
  Heart,
  Menu,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import { propertyAPI, bookingAPI } from "./services/api";
import Booking from "./Booking";
import MyBookings from "./MyBookings";
import Signup from "./Signup";
import Login from "./Login";
import Payment from "./Payment";
import "./App.css";

const hotelImages = {
  Vijayawada: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
  Hyderabad: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
  Goa: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
  Bengaluru: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=900",
  Chennai: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900",
  Udaipur: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900",
  Manali: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
  Mumbai: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900",
  Jaipur: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900",
  Delhi: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
};

function App() {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Guests");

  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);

  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [pendingBooking, setPendingBooking] = useState(null);
  const [showMyBookings, setShowMyBookings] = useState(false);

  const [authPage, setAuthPage] = useState(null);

  const [loggedInEmail, setLoggedInEmail] = useState(
    () => localStorage.getItem("starlightEmail") || ""
  );

  const [loggedInUserId, setLoggedInUserId] = useState(
    () => localStorage.getItem("starlightUserId") || ""
  );

  const [apiStatus, setApiStatus] = useState("Loading properties...");
  const [errorMessage, setErrorMessage] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  // Load hotels from Property Service
  useEffect(() => {
    propertyAPI
      .getProperties()
      .then((response) => {
        setHotels(response.data);
        setFilteredHotels(response.data);
        setApiStatus("Backend connected successfully!");
        setErrorMessage("");
      })
      .catch((error) => {
        console.error("Property Service error:", error);
        setApiStatus("Backend connection failed.");
        setErrorMessage("Unable to load hotels. Please try again.");
      });
  }, []);

  function getHotelImage(hotel) {
    return (
      hotelImages[hotel.location] ||
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900"
    );
  }

  function handleSearch(event) {
    event.preventDefault();

    const search = destination.trim().toLowerCase();

    const results = hotels.filter((hotel) => {
      return (
        hotel.location?.toLowerCase().includes(search) ||
        hotel.propertyName?.toLowerCase().includes(search)
      );
    });

    setFilteredHotels(results);
  }

  function showAllHotels() {
    setDestination("");
    setFilteredHotels(hotels);
  }

  function goBack() {
    setSelectedHotel(null);
    setShowBooking(false);
    setShowPayment(false);
    setPendingBooking(null);
    setShowMyBookings(false);
    setAuthPage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openHotelDetails(hotel) {
    setSelectedHotel(hotel);
    setShowBooking(false);
    setShowPayment(false);
    setPendingBooking(null);
    setShowMyBookings(false);
    setAuthPage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openMyBookings() {
    setSelectedHotel(null);
    setShowBooking(false);
    setShowPayment(false);
    setPendingBooking(null);
    setShowMyBookings(true);
    setAuthPage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openBookingPage() {
    setShowBooking(true);
    setShowPayment(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToHotelDetails() {
    setShowBooking(false);
    setShowPayment(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Open Login page
  function openLogin() {
    setSelectedHotel(null);
    setShowBooking(false);
    setShowPayment(false);
    setPendingBooking(null);
    setShowMyBookings(false);
    setAuthPage("login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Open Signup page
  function openSignup() {
    setSelectedHotel(null);
    setShowBooking(false);
    setShowPayment(false);
    setPendingBooking(null);
    setShowMyBookings(false);
    setAuthPage("signup");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Handle successful login
  function handleLoginSuccess(email) {
    const userId = localStorage.getItem("starlightUserId");

    setLoggedInEmail(email);
    setLoggedInUserId(userId || "");
    setAuthPage(null);
    setSelectedHotel(null);
    setShowBooking(false);
    setShowPayment(false);
    setPendingBooking(null);
    setShowMyBookings(false);

    alert("Login successful! Welcome to Starlight.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem("starlightToken");
    localStorage.removeItem("starlightEmail");
    localStorage.removeItem("starlightUserId");
    localStorage.removeItem("starlightRole");

    setLoggedInEmail("");
    setLoggedInUserId("");
    setAuthPage(null);
    goBack();

    alert("You have been logged out.");
  }

  // Save booking through API Gateway
  async function handleBookingConfirmation(bookingData) {
  try {
    const response = await bookingAPI.createBooking({
      ...bookingData,
      userId: Number(localStorage.getItem("starlightUserId")),
    });

    console.log("Booking created successfully:", response.data);

    return response.data;
  } catch (error) {
    console.error("Booking error:", error);

    alert(
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Booking failed. Please try again."
    );

    throw error;
  }
}
  // Handle successful demonstration payment
  function handlePaymentSuccess(paymentData) {
    alert(
      "Payment successful!\n" +
      "Transaction ID: " + paymentData.transactionId +
      "\nBooking ID: " + paymentData.bookingId
    );

    setShowPayment(false);
    setShowBooking(false);
    setSelectedHotel(null);
    setPendingBooking(null);
    setShowMyBookings(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="website">

      {/* NAVIGATION */}
      <header className="navbar">

        <a
          className="logo"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            goBack();
          }}
        >
          <span className="logo-icon">✦</span>
          STARLIGHT
        </a>

        <nav className="nav-links">

          <a href="#home" onClick={goBack}>
            Home
          </a>

          <a href="#hotels" onClick={goBack}>
            Explore Hotels
          </a>

          <a
            href="#my-bookings"
            onClick={(event) => {
              event.preventDefault();
              openMyBookings();
            }}
          >
            My Bookings
          </a>

          <a href="#about" onClick={goBack}>
            About Us
          </a>

        </nav>

        <div className="nav-actions">

          {loggedInEmail ? (
            <>
              <span style={{ fontSize: "13px", color: "#263b31" }}>
                {loggedInEmail}
              </span>

              <button
                className="signup-button"
                type="button"
                onClick={handleLogout}
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <button
                className="login-button"
                type="button"
                onClick={openLogin}
              >
                Log In
              </button>

              <button
                className="signup-button"
                type="button"
                onClick={openSignup}
              >
                Sign Up
              </button>
            </>
          )}

        </div>

        <button className="menu-button" aria-label="Menu" type="button">
          <Menu size={24} />
        </button>

      </header>

      {/* PAGE CONTENT */}

      {authPage === "login" ? (

        <Login
          onBack={goBack}
          onSignup={openSignup}
          onLoginSuccess={handleLoginSuccess}
        />

      ) : authPage === "signup" ? (

        <Signup
          onBack={goBack}
          onLogin={openLogin}
        />

      ) : showMyBookings ? (

        <MyBookings onBack={goBack} />

      ) : showPayment && pendingBooking ? (

        <Payment
          booking={pendingBooking}
          onBack={() => {
            setShowPayment(false);
            setShowBooking(true);
          }}
          onPaymentSuccess={handlePaymentSuccess}
        />

      ) : selectedHotel ? (

        showBooking ? (

          <Booking
            hotel={selectedHotel}
            onBack={backToHotelDetails}
            onConfirm={handleBookingConfirmation}
          />

        ) : (

          <main className="hotel-section">

            <button
              className="details-button"
              type="button"
              onClick={goBack}
            >
              <ArrowLeft size={16} />
              Back to hotels
            </button>

            <div className="hotel-details-page">

              <img
                className="details-main-image"
                src={getHotelImage(selectedHotel)}
                alt={selectedHotel.propertyName}
              />

              <div className="details-content">

                <p className="eyebrow dark-eyebrow">
                  STARLIGHT PROPERTY
                </p>

                <h1>{selectedHotel.propertyName}</h1>

                <p className="hotel-location">
                  <MapPin size={18} />
                  {selectedHotel.location}
                </p>

                <h2>About this property</h2>

                <p>{selectedHotel.description}</p>

                <p>
                  Property type: {selectedHotel.propertyType}
                </p>

                <div className="details-price">
                  <strong>
                    ₹
                    {Number(
                      selectedHotel.pricePerNight
                    ).toLocaleString("en-IN")}
                  </strong>

                  <span> / night</span>
                </div>

                <button
                  className="signup-button"
                  type="button"
                  onClick={openBookingPage}
                >
                  Book Now
                </button>

              </div>

            </div>

          </main>

        )

      ) : (

        <main>

          {/* HERO SECTION */}
          <section className="hero" id="home">

            <div className="hero-overlay"></div>

            <div className="hero-content">

              <p className="eyebrow">
                YOUR JOURNEY BEGINS HERE
              </p>

              <h1>
                Find your perfect
                <br />
                <span>place to stay.</span>
              </h1>

              <p className="hero-description">
                Discover beautiful stays, unforgettable experiences
                and places that feel like home.
              </p>

              {/* HOTEL SEARCH */}
              <form className="search-panel" onSubmit={handleSearch}>

                <div className="search-field">
                  <MapPin size={20} />
                  <div>
                    <label>Destination</label>
                    <input
                      type="text"
                      placeholder="Where are you going?"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </div>
                </div>

                <div className="search-field">
                  <CalendarDays size={20} />
                  <div>
                    <label>Check-in</label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="search-field">
                  <CalendarDays size={20} />
                  <div>
                    <label>Check-out</label>
                    <input
                      type="date"
                      min={checkIn || undefined}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="search-field">
                  <Users size={20} />
                  <div>
                    <label>Guests</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                      <option>5+ Guests</option>
                    </select>
                  </div>
                </div>

                <button className="search-button" type="submit">
                  <Search size={19} />
                  Search
                </button>

              </form>

            </div>

          </section>

          {/* HOTEL LIST */}
          <section className="hotel-section" id="hotels">

            <div className="section-heading">

              <div>
                <p className="eyebrow dark-eyebrow">
                  HANDPICKED FOR YOU
                </p>

                <h2>Discover exceptional stays</h2>

                <p className="section-description">
                  Find your next favourite destination with Starlight.
                </p>
              </div>

              <button
                className="view-all"
                type="button"
                onClick={showAllHotels}
              >
                View all hotels
                <ArrowRight size={17} />
              </button>

            </div>

            <div className="hotel-grid">

              {errorMessage ? (

                <p className="no-results">{errorMessage}</p>

              ) : filteredHotels.length > 0 ? (

                filteredHotels.map((hotel) => (

                  <article className="hotel-card" key={hotel.id}>

                    <div className="hotel-image">

                      <img
                        src={getHotelImage(hotel)}
                        alt={hotel.propertyName}
                      />

                      <span className="hotel-tag">
                        {hotel.propertyType}
                      </span>

                      <button
                        className="favorite-button"
                        type="button"
                        aria-label="Add to favourites"
                      >
                        <Heart size={19} />
                      </button>

                    </div>

                    <div className="hotel-info">

                      <div className="hotel-title-row">

                        <h3>{hotel.propertyName}</h3>

                        <span className="rating">
                          <Star size={15} fill="currentColor" />
                          4.8
                        </span>

                      </div>

                      <p className="hotel-location">
                        <MapPin size={15} />
                        {hotel.location}
                      </p>

                      <p>{hotel.description}</p>

                      <div className="hotel-bottom">

                        <p>
                          <strong>
                            ₹
                            {Number(
                              hotel.pricePerNight
                            ).toLocaleString("en-IN")}
                          </strong>

                          <span> / night</span>
                        </p>

                        <button
                          className="details-button"
                          type="button"
                          onClick={() => openHotelDetails(hotel)}
                        >
                          View Details
                        </button>

                      </div>

                    </div>

                  </article>

                ))

              ) : (

                <p className="no-results">
                  No matching hotels found. Try another destination.
                </p>

              )}

            </div>

          </section>

          {/* ABOUT SECTION */}
          <section className="about-section" id="about">

            <p className="eyebrow dark-eyebrow">
              THE STARLIGHT EXPERIENCE
            </p>

            <h2>Every stay tells a story.</h2>

            <p>
              From relaxing escapes to exciting city adventures,
              we're here to make every journey special.
            </p>

          </section>

        </main>

      )}

      {/* FOOTER */}
      <footer className="footer">

        <a
          className="logo footer-logo"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            goBack();
          }}
        >
          <span className="logo-icon">✦</span>
          STARLIGHT
        </a>

        <p>
          © 2026 Starlight. Your journey, our priority.
        </p>

      </footer>

      {/* BACKEND STATUS */}
      <div
        style={{
          padding: "12px",
          textAlign: "center",
          background: "#f1f5f2",
          color: "#243b30",
          fontSize: "13px",
        }}
      >
        Backend status: {apiStatus}
        {bookingLoading && " | Saving booking..."}
      </div>

    </div>
  );
}

export default App;
