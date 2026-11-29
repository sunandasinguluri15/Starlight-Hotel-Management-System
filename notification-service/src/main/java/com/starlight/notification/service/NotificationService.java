
package com.starlight.notification.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.starlight.notification.entity.Notification;
import com.starlight.notification.repository.NotificationRepository;

@Service
public class NotificationService {

    private final NotificationRepository repository;

    public NotificationService(NotificationRepository repository) {
        this.repository = repository;
    }

    public List<Notification> getAllNotifications() {
        return repository.findAll();
    }

    public Notification getNotificationById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found: " + id));
    }

    public Notification saveNotification(Notification notification) {
        return repository.save(notification);
    }
}
