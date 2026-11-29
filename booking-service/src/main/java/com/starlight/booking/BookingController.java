
package com.starlight.booking;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @GetMapping("/")
    public List<Booking> home() {
        return bookingService.getAllBookings();
    }

    @PostMapping("/bookings")
    public ResponseEntity<?> createBooking(@RequestBody Booking booking) {

        try {
            Booking savedBooking = bookingService.saveBooking(booking);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(savedBooking);

        } catch (RuntimeException e) {

            String message = e.getMessage();

            if (message != null &&
                    message.contains("already booked")) {
                return ResponseEntity
                        .status(HttpStatus.CONFLICT)
                        .body(message);
            }

            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(message);
        }
    }

    @GetMapping("/bookings")
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    @GetMapping("/bookings/{id}")
    public Booking getBookingById(@PathVariable Long id) {
        return bookingService.getBookingById(id);
    }

    @PutMapping("/bookings/{id}/status")
    public Booking updateBookingStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return bookingService.updateBookingStatus(id, status);
    }

    // Get unavailable room IDs for selected dates
    @GetMapping("/bookings/unavailable-rooms")
    public List<Long> getUnavailableRoomIds(
            @RequestParam Long propertyId,
            @RequestParam LocalDate checkInDate,
            @RequestParam LocalDate checkOutDate) {

        return bookingService.getUnavailableRoomIds(
                propertyId,
                checkInDate,
                checkOutDate);
    }
    @DeleteMapping("/bookings/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable Long id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.noContent().build();
    }
}
