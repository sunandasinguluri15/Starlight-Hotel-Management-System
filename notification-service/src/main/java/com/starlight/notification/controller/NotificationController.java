
package com.starlight.notification.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.starlight.notification.entity.Notification;
import com.starlight.notification.service.NotificationService;

@RestController
public class NotificationController {

    private final NotificationService service;

    public NotificationController(NotificationService service) {
        this.service = service;
    }

    @GetMapping("/")
    public List<Notification> home() {
        return service.getAllNotifications();
    }

    @GetMapping("/notifications")
    public List<Notification> getAllNotifications() {
        return service.getAllNotifications();
    }

    @GetMapping("/notifications/{id}")
    public Notification getNotificationById(@PathVariable Long id) {
        return service.getNotificationById(id);
    }

    @PostMapping("/notifications")
    public Notification createNotification(@RequestBody Notification notification) {
        return service.saveNotification(notification);
    }
}
