
package com.starlight.auth.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthHomeController {

    @GetMapping("/")
    public String home() {
        return "Starlight Auth Service is running!";
    }
}
