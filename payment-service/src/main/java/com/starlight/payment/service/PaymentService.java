
package com.starlight.payment.service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;

import org.springframework.stereotype.Service;

import com.starlight.payment.entity.Payment;
import com.starlight.payment.repository.PaymentRepository;

@Service
public class PaymentService {

    private final PaymentRepository repository;

    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();

    public PaymentService(PaymentRepository repository) {
        this.repository = repository;
    }

    public List<Payment> getAllPayments() {
        return repository.findAll();
    }

    public Payment getPaymentById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Payment not found: " + id));
    }

    public Payment savePayment(Payment payment) {

        if (payment.getPaymentStatus() == null) {
            payment.setPaymentStatus("PENDING");
        }

        if ("SUCCESS".equalsIgnoreCase(payment.getPaymentStatus())) {

            if (payment.getBookingId() == null) {
                throw new RuntimeException("Booking ID is required");
            }

            try {
                String url = "http://localhost:8085/bookings/"
                        + payment.getBookingId()
                        + "/status?status=CONFIRMED";

                System.out.println("Confirming booking: "
                        + payment.getBookingId());

                HttpRequest request = HttpRequest.newBuilder()
                        .uri(URI.create(url))
                        .timeout(Duration.ofSeconds(10))
                        .PUT(HttpRequest.BodyPublishers.noBody())
                        .build();

                HttpResponse<String> response = httpClient.send(
                        request,
                        HttpResponse.BodyHandlers.ofString());

                System.out.println("Booking Service HTTP Status: "
                        + response.statusCode());

                System.out.println("Booking Service Response: "
                        + response.body());

                if (response.statusCode() < 200
                        || response.statusCode() >= 300) {
                    throw new RuntimeException(
                            "Booking confirmation failed: "
                                    + response.body());
                }

                if (!response.body().contains("CONFIRMED")) {
                    throw new RuntimeException(
                            "Booking Service did not confirm booking. "
                                    + "Response: " + response.body());
                }

                System.out.println("Booking confirmed successfully!");

            } catch (Exception e) {
                throw new RuntimeException(
                        "Booking confirmation failed: " + e.getMessage(), e);
            }
        }

        return repository.save(payment);
    }
}
