
package com.starlight.booking;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    @Query("""
        SELECT b FROM Booking b
        WHERE b.roomId = :roomId
        AND b.bookingStatus IN ('PENDING', 'CONFIRMED')
        AND b.checkInDate < :checkOutDate
        AND b.checkOutDate > :checkInDate
        """)
    List<Booking> findOverlappingBookings(
            @Param("roomId") Long roomId,
            @Param("checkInDate") LocalDate checkInDate,
            @Param("checkOutDate") LocalDate checkOutDate);

    @Query("""
        SELECT DISTINCT b.roomId FROM Booking b
        WHERE b.propertyId = :propertyId
        AND b.roomId IS NOT NULL
        AND b.bookingStatus IN ('PENDING', 'CONFIRMED')
        AND b.checkInDate < :checkOutDate
        AND b.checkOutDate > :checkInDate
        """)
    List<Long> findUnavailableRoomIds(
            @Param("propertyId") Long propertyId,
            @Param("checkInDate") LocalDate checkInDate,
            @Param("checkOutDate") LocalDate checkOutDate);
}
