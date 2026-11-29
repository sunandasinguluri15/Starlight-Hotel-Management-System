package com.starlight.property;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PropertyService {

    @Autowired
    private PropertyRepository repository;

    public Property saveProperty(Property property) {
        return repository.save(property);
    }

    public List<Property> getAllProperties() {
        return repository.findAll();
    }

    public Property getPropertyById(Long id) {
        return repository.findById(id).orElse(null);
    }
}