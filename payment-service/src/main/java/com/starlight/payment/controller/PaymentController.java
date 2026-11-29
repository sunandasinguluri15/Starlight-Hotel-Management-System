
package com.starlight.payment.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.starlight.payment.entity.Payment;
import com.starlight.payment.service.PaymentService;

@RestController
public class PaymentController {

    private final PaymentService service;

    public PaymentController(PaymentService service) {
        this.service = service;
    }

    @GetMapping("/")
    public List<Payment> home() {
        return service.getAllPayments();
    }

    @GetMapping("/payments")
    public List<Payment> getAllPayments() {
        return service.getAllPayments();
    }

    @GetMapping("/payments/{id}")
    public Payment getPaymentById(@PathVariable Long id) {
        return service.getPaymentById(id);
    }

    @PostMapping("/payments")
    public ResponseEntity<?> createPayment(@RequestBody Payment payment) {
        try {
            if (payment.getBookingId() == null
                    || payment.getUserId() == null
                    || payment.getAmount() <= 0
                    || payment.getPaymentMethod() == null
                    || payment.getPaymentMethod().isBlank()) {

                return ResponseEntity.badRequest().body(Map.of(
                        "message", "Booking ID, User ID, amount and payment method are required"
                ));
            }

            Payment savedPayment = service.savePayment(payment);

            return ResponseEntity.ok(savedPayment);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "message", e.getMessage()
            ));
        }
    }
}
