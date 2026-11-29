
package com.starlight.payment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.starlight.payment.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

}
