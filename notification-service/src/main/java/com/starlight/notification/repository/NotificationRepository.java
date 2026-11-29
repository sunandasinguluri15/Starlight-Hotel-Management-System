
package com.starlight.notification.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.starlight.notification.entity.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
}
