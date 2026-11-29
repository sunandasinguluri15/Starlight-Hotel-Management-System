
package com.starlight.booking;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Transactional
    public Booking saveBooking(Booking booking) {

        if (booking.getCheckInDate() == null
                || booking.getCheckOutDate() == null) {
            throw new RuntimeException(
                    "Check-in and check-out dates are required");
        }

        if (!booking.getCheckOutDate()
                .isAfter(booking.getCheckInDate())) {
            throw new RuntimeException(
                    "Check-out date must be after check-in date");
        }

        if (booking.getBookingStatus() == null) {
            booking.setBookingStatus("PENDING");
        }

        if (booking.getRoomId() != null) {

            List<Booking> overlappingBookings =
                    bookingRepository.findOverlappingBookings(
                            booking.getRoomId(),
                            booking.getCheckInDate(),
                            booking.getCheckOutDate());

            if (!overlappingBookings.isEmpty()) {
                throw new RuntimeException(
                        "This room is already booked for the selected dates");
            }
        }

        return bookingRepository.save(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id).orElse(null);
    }

    public Booking updateBookingStatus(Long id, String status) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        booking.setBookingStatus(status);

        return bookingRepository.save(booking);
    }

    // Find rooms unavailable for the selected dates
    public List<Long> getUnavailableRoomIds(
            Long propertyId,
            LocalDate checkInDate,
            LocalDate checkOutDate) {

        if (checkInDate == null || checkOutDate == null
                || !checkOutDate.isAfter(checkInDate)) {
            throw new RuntimeException(
                    "Valid check-in and check-out dates are required");
        }

        return bookingRepository.findUnavailableRoomIds(
                propertyId,
                checkInDate,
                checkOutDate);
    }
    public void deleteBooking(Long id) {

        if (!bookingRepository.existsById(id)) {
            throw new RuntimeException("Booking not found");
        }

        bookingRepository.deleteById(id);
    }
}
