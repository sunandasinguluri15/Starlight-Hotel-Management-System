
package com.starlight.property;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class PropertyController {

    @Autowired
    private PropertyService service;

    // Temporary test endpoint
    @GetMapping("/test")
    public String test() {
        return "Property Controller is working!";
    }

    // Display all properties when opening the Eureka link
    @GetMapping("/")
    public List<Property> home() {
        return service.getAllProperties();
    }

    // Add a new property
    @PostMapping("/properties")
    public Property createProperty(@RequestBody Property property) {
        return service.saveProperty(property);
    }

    // Display all properties
    @GetMapping("/properties")
    public List<Property> getAllProperties() {
        return service.getAllProperties();
    }

    // Display property by ID
    @GetMapping("/properties/{id}")
    public Property getPropertyById(@PathVariable Long id) {
        return service.getPropertyById(id);
    }
}
