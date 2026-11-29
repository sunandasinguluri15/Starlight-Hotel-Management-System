
import { useState, useEffect } from "react";

import {
  CalendarDays,
  Users,
  User,
  Mail,
  Phone,
  ArrowLeft,
  MapPin,
  BedDouble,
} from "lucide-react";

import { roomAPI, bookingAPI } from "./services/api";
import "./App.css";

const hotelImages = {
  Vijayawada:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
  Hyderabad:
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
  Goa:
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
  Bengaluru:
    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=900",
  Chennai:
    "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900",
  Udaipur:
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900",
  Manali:
    "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
  Mumbai:
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900",
  Jaipur:
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900",
  Delhi:
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
};

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Booking({ hotel, onBack, onConfirm }) {
  const [guestName, setGuestName] = useState("");

  const [email, setEmail] = useState(
    localStorage.getItem("starlightEmail") || ""
  );

  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  // Room states
  const [rooms, setRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState("");
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [roomError, setRoomError] = useState("");

  // Date-wise availability states
  const [unavailableRoomIds, setUnavailableRoomIds] = useState([]);
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Load rooms belonging to the selected hotel
  useEffect(() => {
    let isActive = true;

    async function fetchRooms() {
      try {
        setLoadingRooms(true);
        setRoomError("");
        setRooms([]);
        setSelectedRoomId("");

        const response = await roomAPI.getAvailableRooms(hotel.id);

        if (isActive) {
          setRooms(response.data);
        }
      } catch (error) {
        console.error("Room loading error:", error);

        if (isActive) {
          setRoomError(
            "Unable to load rooms. Please check the Room Service and try again."
          );
        }
      } finally {
        if (isActive) {
          setLoadingRooms(false);
        }
      }
    }

    fetchRooms();

    return () => {
      isActive = false;
    };
  }, [hotel.id]);

  // Check room availability whenever the dates change
  useEffect(() => {
    let isActive = true;

    async function checkAvailability() {
      if (!checkIn || !checkOut || checkOut <= checkIn) {
        setUnavailableRoomIds([]);
        setLoadingAvailability(false);
        setAvailabilityError("");
        return;
      }

      try {
        setLoadingAvailability(true);
        setAvailabilityError("");
        setSelectedRoomId("");

        const response = await bookingAPI.getUnavailableRoomIds(
          hotel.id,
          checkIn,
          checkOut
        );

        if (isActive) {
          setUnavailableRoomIds(response.data);
        }
      } catch (error) {
        console.error("Availability checking error:", error);

        if (isActive) {
          setAvailabilityError(
            "Unable to check room availability. Please try again."
          );
        }
      } finally {
        if (isActive) {
          setLoadingAvailability(false);
        }
      }
    }

    checkAvailability();

    return () => {
      isActive = false;
    };
  }, [hotel.id, checkIn, checkOut]);

  // Find the selected room
  const selectedRoom = rooms.find(
    (room) => Number(room.id) === Number(selectedRoomId)
  );

  // Filter rooms by guest capacity and date-wise availability
  const suitableRooms = rooms.filter(
    (room) =>
      Number(room.capacity) >= Number(guests) &&
      !unavailableRoomIds.some(
        (id) => Number(id) === Number(room.id)
      )
  );

  // Calculate nights
  const numberOfNights =
    checkIn && checkOut
      ? Math.round(
          (new Date(checkOut + "T00:00:00") -
            new Date(checkIn + "T00:00:00")) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  // Calculate price using the selected room
  const price = selectedRoom
    ? Number(selectedRoom.pricePerNight)
    : 0;

  const totalAmount = numberOfNights * price;

  function handleGuestChange(event) {
    const newGuests = event.target.value;
    setGuests(newGuests);

    if (
      selectedRoom &&
      Number(selectedRoom.capacity) < Number(newGuests)
    ) {
      setSelectedRoomId("");
    }
  }

  async function handleSubmit(event) {
  event.preventDefault();

  if (isSubmitting) return;

  if (!guestName.trim() || !email.trim() || !phone.trim()) {
    alert("Please enter all guest details.");
    return;
  }

  if (checkIn < getTodayDate()) {
    alert("Check-in date cannot be in the past.");
    return;
  }

  if (numberOfNights <= 0) {
    alert("Check-out must be after check-in.");
    return;
  }

  if (loadingAvailability || availabilityError) {
    alert("Please wait until room availability is checked.");
    return;
  }

  if (!selectedRoom) {
    alert("Please select an available room.");
    return;
  }

  if (unavailableRoomIds.some(
    (id) => Number(id) === Number(selectedRoom.id)
  )) {
    alert("This room is no longer available for these dates.");
    setSelectedRoomId("");
    return;
  }

  if (Number(selectedRoom.capacity) < Number(guests)) {
    alert("The selected room cannot accommodate this many guests.");
    return;
  }

  if (totalAmount <= 0) {
    alert("Unable to calculate the booking amount.");
    return;
  }

  const bookingData = {
    propertyId: Number(hotel.id),
    roomId: Number(selectedRoom.id),
    checkInDate: checkIn,
    checkOutDate: checkOut,
    bookingStatus: "PENDING",
    totalPrice: totalAmount,
  };

  try {
    setIsSubmitting(true);
    await onConfirm(bookingData);
  } catch (error) {
    console.error("Booking submission failed:", error);
  } finally {
    setIsSubmitting(false);
  }
}

  const image =
    hotelImages[hotel.location] ||
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900";

  return (
    <main className="booking-page">
      <div className="booking-heading">
        <button
          className="booking-back-button"
          type="button"
          onClick={onBack}
        >
          <ArrowLeft size={18} /> Back to hotel
        </button>

        <p className="booking-eyebrow">
          STARLIGHT RESERVATIONS
        </p>

        <h1>Complete your booking</h1>
        <p>Enter your details to reserve your stay.</p>
      </div>

      <div className="booking-layout">
        <section className="booking-form-card">
          <h2>Guest information</h2>

          <p className="booking-muted">
            Please provide the details of the primary guest.
          </p>

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="booking-field">
              <label htmlFor="guestName">
                <User size={16} /> Full name
              </label>

              <input
                id="guestName"
                type="text"
                placeholder="Enter your full name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="guestEmail">
                <Mail size={16} /> Email address
              </label>

              <input
                id="guestEmail"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="guestPhone">
                <Phone size={16} /> Phone number
              </label>

              <input
                id="guestPhone"
                type="tel"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
                required
              />
            </div>

            <div className="booking-divider" />

            <h2>Your stay</h2>

            <div className="booking-date-grid">
              <div className="booking-field">
                <label htmlFor="checkIn">
                  <CalendarDays size={16} /> Check-in
                </label>

                <input
                  id="checkIn"
                  type="date"
                  min={getTodayDate()}
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    setSelectedRoomId("");

                    if (checkOut && e.target.value >= checkOut) {
                      setCheckOut("");
                    }
                  }}
                  required
                />
              </div>

              <div className="booking-field">
                <label htmlFor="checkOut">
                  <CalendarDays size={16} /> Check-out
                </label>

                <input
                  id="checkOut"
                  type="date"
                  min={checkIn || getTodayDate()}
                  value={checkOut}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setSelectedRoomId("");
                  }}
                  required
                />
              </div>
            </div>

            <div className="booking-field">
              <label htmlFor="guests">
                <Users size={16} /> Number of guests
              </label>

              <select
                id="guests"
                value={guests}
                onChange={handleGuestChange}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
              </select>
            </div>

            <div className="booking-divider" />

            <h2>
              <BedDouble size={20} /> Select your room
            </h2>

            <div className="booking-field">
              <label htmlFor="room">
                Available rooms
              </label>

              {loadingRooms ? (
                <p className="booking-muted">
                  Loading rooms...
                </p>
              ) : roomError ? (
                <p className="booking-muted">
                  {roomError}
                </p>
              ) : !checkIn || !checkOut ? (
                <p className="booking-muted">
                  Select your check-in and check-out dates to check room availability.
                </p>
              ) : loadingAvailability ? (
                <p className="booking-muted">
                  Checking room availability...
                </p>
              ) : availabilityError ? (
                <p className="booking-muted">
                  {availabilityError}
                </p>
              ) : suitableRooms.length === 0 ? (
                <p className="booking-muted">
                  No rooms available for the selected dates and number of guests.
                  Please change your dates or guest count.
                </p>
              ) : (
                <select
                  id="room"
                  value={selectedRoomId}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  required
                >
                  <option value="">
                    Select a room
                  </option>

                  {suitableRooms.map((room) => (
                    <option
                      key={room.id}
                      value={room.id}
                    >
                      Room {room.roomNumber} - {room.roomType}
                      {" | ₹"}
                      {Number(room.pricePerNight).toLocaleString("en-IN")}
                      {" / night | "}
                      {room.capacity} guests
                    </option>
                  ))}
                </select>
              )}
            </div>

            {selectedRoom && (
              <div className="booking-muted">
                Selected: Room {selectedRoom.roomNumber} (
                {selectedRoom.roomType}) · Capacity:{" "}
                {selectedRoom.capacity} guests
              </div>
            )}

            <button
              className="booking-confirm-button"
              type="submit"
              disabled={
  isSubmitting ||
  loadingRooms ||
  !!roomError ||
  loadingAvailability ||
  !!availabilityError ||
  !selectedRoom
}
            >
              Continue to Payment
            </button>
          </form>
        </section>

        <aside className="booking-summary-card">
          <h2>Booking summary</h2>

          <img
            className="booking-hotel-image"
            src={image}
            alt={hotel.propertyName}
          />

          <h3>{hotel.propertyName}</h3>

          <p className="booking-hotel-location">
            <MapPin size={16} /> {hotel.location}
          </p>

          <div className="booking-divider" />

          <div className="booking-summary-row">
            <span>Selected room</span>
            <strong>
              {selectedRoom
                ? `${selectedRoom.roomNumber} - ${selectedRoom.roomType}`
                : "Not selected"}
            </strong>
          </div>

          <div className="booking-summary-row">
            <span>Price per night</span>
            <strong>
              ₹{price.toLocaleString("en-IN")}
            </strong>
          </div>

          <div className="booking-summary-row">
            <span>Number of nights</span>
            <strong>{numberOfNights}</strong>
          </div>

          <div className="booking-summary-row">
            <span>Guests</span>
            <strong>{guests}</strong>
          </div>

          <div className="booking-divider" />

          <div className="booking-total-row">
            <span>Total amount</span>
            <strong>
              ₹{totalAmount.toLocaleString("en-IN")}
            </strong>
          </div>

          <p className="booking-muted booking-note">
            Your total is calculated using the selected room,
            number of guests and stay dates.
          </p>
        </aside>
      </div>
    </main>
  );
}

export default Booking;
